from reportlab.lib.pagesizes import letter, A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.graphics.shapes import Drawing
from reportlab.graphics.charts.linecharts import HorizontalLineChart
from reportlab.graphics.charts.barcharts import VerticalBarChart
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.graph_objects as go
import plotly.express as px
from datetime import datetime, timedelta
import pandas as pd
import numpy as np
import io
import base64
from typing import Dict, List, Any
import os

class AgriculturalReportGenerator:
    def __init__(self):
        self.styles = getSampleStyleSheet()
        self.title_style = ParagraphStyle(
            'CustomTitle',
            parent=self.styles['Heading1'],
            fontSize=18,
            spaceAfter=30,
            textColor=colors.darkgreen
        )
        self.heading_style = ParagraphStyle(
            'CustomHeading',
            parent=self.styles['Heading2'],
            fontSize=14,
            spaceAfter=12,
            textColor=colors.darkblue
        )
        
    def generate_inventory_report(self, products: List[Dict], output_path: str) -> str:
        """Generate comprehensive inventory report for agricultural products"""
        doc = SimpleDocTemplate(output_path, pagesize=A4)
        story = []
        
        # Title
        title = Paragraph("Agricultural Inventory Report", self.title_style)
        story.append(title)
        story.append(Spacer(1, 12))
        
        # Report metadata
        report_date = datetime.now().strftime("%B %d, %Y")
        metadata = Paragraph(f"Generated on: {report_date}", self.styles['Normal'])
        story.append(metadata)
        story.append(Spacer(1, 20))
        
        # Executive Summary
        story.append(Paragraph("Executive Summary", self.heading_style))
        
        total_products = len(products)
        total_value = sum(p.get('quantity', 0) * p.get('unitPrice', 0) for p in products)
        low_stock_items = len([p for p in products if p.get('quantity', 0) <= p.get('minStockLevel', 0)])
        
        summary_data = [
            ['Metric', 'Value'],
            ['Total Products', str(total_products)],
            ['Total Inventory Value', f"${total_value:,.2f}"],
            ['Low Stock Items', str(low_stock_items)],
            ['Report Date', report_date]
        ]
        
        summary_table = Table(summary_data)
        summary_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 14),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        
        story.append(summary_table)
        story.append(Spacer(1, 20))
        
        # Product Categories Analysis
        story.append(Paragraph("Product Categories", self.heading_style))
        
        # Group products by category
        category_stats = {}
        for product in products:
            category = product.get('category', {}).get('name', 'Unknown')
            if category not in category_stats:
                category_stats[category] = {'count': 0, 'value': 0}
            category_stats[category]['count'] += 1
            category_stats[category]['value'] += product.get('quantity', 0) * product.get('unitPrice', 0)
        
        category_data = [['Category', 'Products', 'Total Value']]
        for category, stats in category_stats.items():
            category_data.append([category, str(stats['count']), f"${stats['value']:,.2f}"])
        
        category_table = Table(category_data)
        category_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.darkgreen),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 12),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.lightgrey),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        
        story.append(category_table)
        story.append(Spacer(1, 20))
        
        # Low Stock Alert
        if low_stock_items > 0:
            story.append(Paragraph("⚠️ Low Stock Alerts", self.heading_style))
            
            low_stock_products = [p for p in products if p.get('quantity', 0) <= p.get('minStockLevel', 0)]
            low_stock_data = [['Product Name', 'Current Stock', 'Min Level', 'Status']]
            
            for product in low_stock_products[:10]:  # Show top 10
                status = "CRITICAL" if product.get('quantity', 0) == 0 else "LOW"
                low_stock_data.append([
                    product.get('name', 'Unknown'),
                    str(product.get('quantity', 0)),
                    str(product.get('minStockLevel', 0)),
                    status
                ])
            
            low_stock_table = Table(low_stock_data)
            low_stock_table.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.red),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
                ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                ('FONTSIZE', (0, 0), (-1, 0), 12),
                ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
                ('BACKGROUND', (0, 1), (-1, -1), colors.lightyellow),
                ('GRID', (0, 0), (-1, -1), 1, colors.black)
            ]))
            
            story.append(low_stock_table)
            story.append(Spacer(1, 20))
        
        # Recommendations
        story.append(Paragraph("Recommendations", self.heading_style))
        recommendations = self._generate_inventory_recommendations(products)
        for rec in recommendations:
            story.append(Paragraph(f"• {rec}", self.styles['Normal']))
            story.append(Spacer(1, 6))
        
        # Build PDF
        doc.build(story)
        return output_path
    
    def generate_prediction_report(self, predictions: List[Dict], output_path: str) -> str:
        """Generate ML prediction analysis report"""
        doc = SimpleDocTemplate(output_path, pagesize=A4)
        story = []
        
        # Title
        title = Paragraph("Agricultural Demand Prediction Report", self.title_style)
        story.append(title)
        story.append(Spacer(1, 12))
        
        # Report metadata
        report_date = datetime.now().strftime("%B %d, %Y")
        metadata = Paragraph(f"Generated on: {report_date}", self.styles['Normal'])
        story.append(metadata)
        story.append(Spacer(1, 20))
        
        # Prediction Summary
        story.append(Paragraph("Prediction Summary", self.heading_style))
        
        avg_confidence = np.mean([p.get('confidence', 0) for p in predictions])
        high_demand_products = len([p for p in predictions if p.get('predicted_demand', 0) > 150])
        
        summary_text = f"""
        This report analyzes demand predictions for {len(predictions)} agricultural products.
        Average prediction confidence: {avg_confidence:.1%}
        Products with high demand forecast: {high_demand_products}
        
        The predictions consider seasonal factors, weather conditions, and crop calendar data
        to provide accurate demand forecasts for agricultural inputs.
        """
        
        story.append(Paragraph(summary_text, self.styles['Normal']))
        story.append(Spacer(1, 20))
        
        # Predictions Table
        story.append(Paragraph("Detailed Predictions", self.heading_style))
        
        pred_data = [['Product', 'Predicted Demand', 'Confidence', 'Recommendation']]
        for pred in predictions[:15]:  # Show top 15
            recommendation = "Increase Stock" if pred.get('predicted_demand', 0) > 150 else "Monitor"
            pred_data.append([
                pred.get('product_id', 'Unknown'),
                f"{pred.get('predicted_demand', 0):.0f}",
                f"{pred.get('confidence', 0):.1%}",
                recommendation
            ])
        
        pred_table = Table(pred_data)
        pred_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.darkblue),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 12),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.lightblue),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        
        story.append(pred_table)
        story.append(Spacer(1, 20))
        
        # Build PDF
        doc.build(story)
        return output_path

    def generate_weekly_sales_report(self, report_data: Dict, output_path: str) -> str:
        """Generate comprehensive weekly sales report organized by sales person and date"""
        doc = SimpleDocTemplate(
            output_path,
            pagesize=A4,
            topMargin=0.75*inch,
            bottomMargin=0.75*inch,
            leftMargin=0.75*inch,
            rightMargin=0.75*inch
        )
        story = []

        # Company Header
        company_style = ParagraphStyle(
            'CompanyHeader',
            parent=self.styles['Normal'],
            fontSize=24,
            textColor=colors.Color(0.133, 0.773, 0.369),  # Primary green
            alignment=1,  # Center
            fontName='Helvetica-Bold',
            spaceAfter=6
        )

        subtitle_style = ParagraphStyle(
            'CompanySubtitle',
            parent=self.styles['Normal'],
            fontSize=14,
            textColor=colors.Color(0.133, 0.773, 0.369),
            alignment=1,  # Center
            fontName='Helvetica-Bold',
            spaceAfter=20
        )

        # Company branding
        story.append(Paragraph("SRI LAKSHMI ENTERPRISES", company_style))
        story.append(Paragraph("AGRICULTURAL SUPPLY MANAGEMENT", subtitle_style))
        story.append(Spacer(1, 12))

        # Report title
        title_style = ParagraphStyle(
            'ReportTitle',
            parent=self.styles['Normal'],
            fontSize=18,
            textColor=colors.Color(0.2, 0.2, 0.2),
            alignment=1,  # Center
            fontName='Helvetica-Bold',
            spaceAfter=20
        )

        week_range = f"{report_data['weekStart']} to {report_data['weekEnd']}"
        story.append(Paragraph(f"Weekly Sales Report<br/>{week_range}", title_style))
        story.append(Spacer(1, 20))

        # Report metadata
        report_date = datetime.now().strftime("%B %d, %Y at %I:%M %p")
        metadata_style = ParagraphStyle(
            'Metadata',
            parent=self.styles['Normal'],
            fontSize=10,
            textColor=colors.Color(0.4, 0.4, 0.4),
            alignment=1,  # Center
            spaceAfter=30
        )
        story.append(Paragraph(f"Generated on: {report_date}", metadata_style))

        # Executive Summary
        sales = report_data['sales']
        if not sales:
            story.append(Paragraph("No sales data available for this period.", self.styles['Normal']))
            doc.build(story)
            return output_path

        # Calculate summary statistics
        total_sales = len(sales)
        total_revenue = sum(sale['finalAmount'] for sale in sales)
        total_items_sold = sum(len(sale['items']) for sale in sales)
        unique_customers = len(set(sale['customer']['name'] if sale['customer'] else 'Walk-in Customer' for sale in sales))

        # Group by sales person
        sales_by_person = {}
        for sale in sales:
            person_name = sale['salesPerson']['name']
            if person_name not in sales_by_person:
                sales_by_person[person_name] = []
            sales_by_person[person_name].append(sale)

        # Summary section
        summary_style = ParagraphStyle(
            'SummaryHeading',
            parent=self.styles['Normal'],
            fontSize=14,
            textColor=colors.Color(0.133, 0.773, 0.369),
            fontName='Helvetica-Bold',
            spaceAfter=12
        )

        story.append(Paragraph("Executive Summary", summary_style))

        summary_data = [
            ['Metric', 'Value'],
            ['Total Sales Transactions', f'{total_sales:,}'],
            ['Total Revenue', f'Rs.{total_revenue:,.2f}'],
            ['Total Items Sold', f'{total_items_sold:,}'],
            ['Unique Customers', f'{unique_customers:,}'],
            ['Sales Representatives', f'{len(sales_by_person):,}'],
            ['Average Sale Value', f'Rs.{total_revenue/total_sales if total_sales > 0 else 0:,.2f}'],
        ]

        summary_table = Table(summary_data, colWidths=[3.5*inch, 2.5*inch])
        summary_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.Color(0.133, 0.773, 0.369)),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 12),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 15),
            ('TOPPADDING', (0, 0), (-1, 0), 8),
            ('BACKGROUND', (0, 1), (-1, -1), colors.Color(0.95, 0.98, 0.96)),
            ('GRID', (0, 0), (-1, -1), 1, colors.Color(0.8, 0.8, 0.8)),
            ('FONTSIZE', (0, 1), (-1, -1), 11),
            ('TOPPADDING', (0, 1), (-1, -1), 8),
            ('BOTTOMPADDING', (0, 1), (-1, -1), 8),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.Color(0.95, 0.98, 0.96), colors.white]),
        ]))

        story.append(summary_table)
        story.append(Spacer(1, 30))

        # Sales by Person sections
        person_heading_style = ParagraphStyle(
            'PersonHeading',
            parent=self.styles['Normal'],
            fontSize=16,
            textColor=colors.Color(0.133, 0.773, 0.369),
            fontName='Helvetica-Bold',
            spaceAfter=18,
            spaceBefore=25,
            leading=20
        )

        date_heading_style = ParagraphStyle(
            'DateHeading',
            parent=self.styles['Normal'],
            fontSize=12,
            textColor=colors.Color(0.2, 0.2, 0.2),
            fontName='Helvetica-Bold',
            spaceAfter=12,
            spaceBefore=18,
            leading=15
        )

        for person_name, person_sales in sales_by_person.items():
            # Person header
            person_total = sum(sale['finalAmount'] for sale in person_sales)
            person_count = len(person_sales)

            story.append(Paragraph(
                f"Sales Representative: {person_name}",
                person_heading_style
            ))

            # Person summary
            person_summary_style = ParagraphStyle(
                'PersonSummary',
                parent=self.styles['Normal'],
                fontSize=11,
                textColor=colors.Color(0.3, 0.3, 0.3),
                fontName='Helvetica',
                spaceAfter=18,
                leading=14
            )
            person_summary = f"Total Sales: {person_count} | Total Revenue: Rs.{person_total:,.2f}"
            story.append(Paragraph(person_summary, person_summary_style))

            # Group person's sales by date
            sales_by_date = {}
            for sale in person_sales:
                sale_date = sale['date']
                if sale_date not in sales_by_date:
                    sales_by_date[sale_date] = []
                sales_by_date[sale_date].append(sale)

            # Sort dates
            sorted_dates = sorted(sales_by_date.keys())

            for date in sorted_dates:
                date_sales = sales_by_date[date]
                date_total = sum(sale['finalAmount'] for sale in date_sales)

                # Date header
                formatted_date = datetime.strptime(date, '%Y-%m-%d').strftime('%A, %B %d, %Y')
                story.append(Paragraph(
                    f"{formatted_date} - {len(date_sales)} sales (Rs.{date_total:,.2f})",
                    date_heading_style
                ))

                # Sales table for this date
                sales_data = [['Sale #', 'Time', 'Customer', 'Items', 'Payment', 'Amount']]

                for sale in date_sales:
                    customer_name = sale['customer']['name'] if sale['customer'] else 'Walk-in Customer'
                    items_summary = f"{len(sale['items'])} items"

                    # Truncate long customer names
                    if len(customer_name) > 20:
                        customer_name = customer_name[:17] + "..."

                    sales_data.append([
                        sale['saleNumber'][-8:],  # Last 8 chars of sale number
                        sale['time'][:5],  # HH:MM format
                        customer_name,
                        items_summary,
                        sale['paymentMethod'],
                        f"Rs.{sale['finalAmount']:,.2f}"
                    ])

                sales_table = Table(sales_data, colWidths=[1.1*inch, 0.7*inch, 1.6*inch, 0.8*inch, 0.9*inch, 1.1*inch])
                sales_table.setStyle(TableStyle([
                    ('BACKGROUND', (0, 0), (-1, 0), colors.Color(0.2, 0.2, 0.2)),
                    ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                    ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
                    ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                    ('FONTSIZE', (0, 0), (-1, 0), 10),
                    ('BOTTOMPADDING', (0, 0), (-1, 0), 10),
                    ('TOPPADDING', (0, 0), (-1, 0), 6),
                    ('BACKGROUND', (0, 1), (-1, -1), colors.Color(0.98, 0.99, 0.98)),
                    ('GRID', (0, 0), (-1, -1), 0.5, colors.Color(0.7, 0.7, 0.7)),
                    ('FONTSIZE', (0, 1), (-1, -1), 9),
                    ('TOPPADDING', (0, 1), (-1, -1), 6),
                    ('BOTTOMPADDING', (0, 1), (-1, -1), 6),
                    ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.Color(0.98, 0.99, 0.98)]),
                ]))

                story.append(sales_table)
                story.append(Spacer(1, 18))

                # Detailed items for each sale
                for sale in date_sales:
                    if sale['items']:
                        item_header_style = ParagraphStyle(
                            'ItemHeader',
                            parent=self.styles['Normal'],
                            fontSize=10,
                            fontName='Helvetica-Bold',
                            textColor=colors.Color(0.3, 0.3, 0.3),
                            spaceAfter=8,
                            spaceBefore=5,
                            leading=12
                        )
                        story.append(Paragraph(f"Sale {sale['saleNumber'][-8:]} - Item Details:", item_header_style))

                        items_data = [['Product', 'SKU', 'Category', 'Qty', 'Unit Price', 'Total']]
                        for item in sale['items']:
                            items_data.append([
                                item['productName'][:22] + "..." if len(item['productName']) > 22 else item['productName'],
                                item['sku'],
                                item['category'][:12] + "..." if len(item['category']) > 12 else item['category'],
                                str(item['quantity']),
                                f"Rs.{item['unitPrice']:,.2f}",
                                f"Rs.{item['total']:,.2f}"
                            ])

                        items_table = Table(items_data, colWidths=[2.2*inch, 0.9*inch, 1*inch, 0.5*inch, 0.9*inch, 0.9*inch])
                        items_table.setStyle(TableStyle([
                            ('BACKGROUND', (0, 0), (-1, 0), colors.Color(0.85, 0.85, 0.85)),
                            ('TEXTCOLOR', (0, 0), (-1, 0), colors.Color(0.2, 0.2, 0.2)),
                            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
                            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                            ('FONTSIZE', (0, 0), (-1, 0), 9),
                            ('FONTSIZE', (0, 1), (-1, -1), 8),
                            ('TOPPADDING', (0, 0), (-1, -1), 5),
                            ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
                            ('GRID', (0, 0), (-1, -1), 0.5, colors.Color(0.8, 0.8, 0.8)),
                            ('BACKGROUND', (0, 1), (-1, -1), colors.Color(0.95, 0.95, 0.95)),
                        ]))

                        story.append(items_table)
                        story.append(Spacer(1, 15))

            # Add page break between sales persons (except for the last one)
            if person_name != list(sales_by_person.keys())[-1]:
                story.append(Spacer(1, 30))

        # Build PDF
        doc.build(story)
        return output_path
    
    def _generate_inventory_recommendations(self, products: List[Dict]) -> List[str]:
        """Generate actionable inventory recommendations"""
        recommendations = []
        
        # Analyze stock levels
        low_stock_count = len([p for p in products if p.get('quantity', 0) <= p.get('minStockLevel', 0)])
        if low_stock_count > 0:
            recommendations.append(f"Immediate action required: {low_stock_count} products are below minimum stock levels")
        
        # Analyze by category
        pesticide_products = [p for p in products if 'pesticide' in p.get('category', {}).get('name', '').lower()]
        if pesticide_products:
            avg_stock = np.mean([p.get('quantity', 0) for p in pesticide_products])
            if avg_stock < 100:
                recommendations.append("Pesticide inventory levels are low - consider bulk purchasing for better rates")
        
        # Seasonal recommendations
        current_month = datetime.now().month
        if current_month in [3, 4, 5]:  # Spring
            recommendations.append("Spring season: Increase fertilizer and pesticide stock levels for peak demand")
        elif current_month in [9, 10, 11]:  # Fall
            recommendations.append("Fall season: Prepare for harvest-related product demand")
        
        # General recommendations
        recommendations.append("Implement automated reorder alerts for critical agricultural products")
        recommendations.append("Consider supplier diversification to reduce supply chain risks")
        
        return recommendations

# Global instance
report_generator = AgriculturalReportGenerator()
