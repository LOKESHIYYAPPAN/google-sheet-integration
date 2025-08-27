import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../expense-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-list',
  imports: [CommonModule],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.scss'
})
export class ExpenseList implements OnInit {
  Math = Math;
  sheetsData: any[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(private expenseService: ExpenseService) { }

  ngOnInit(): void {
    this.getExpenses();
  }

  getExpenses() {
    this.expenseService.getExpenses().subscribe({
      next: (res: any) => {
        this.parseApiResponse(res);
        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
        this.error = 'Failed to load expense data. Please try again.';
        this.isLoading = false;
      }
    });
  }

  private parseApiResponse(apiResponse: any): void {
    this.sheetsData = apiResponse.valueRanges.map((sheet: any) => {
      const sheetName = sheet.range.split('!')[0];
      const [headers, ...rows] = sheet.values;

      const data: any[] = rows.map((row: any) => ({
        sNo: row[0] || '',
        name: row[1] || '',
        expenses: row[2] || '',
        amount: row[3] || '0',
        paymentMethod: row[4] || ''
      }));

      return {
        title: sheetName,
        data
      };
    });
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  formatAmount(amount: string): string {
    const num = parseFloat(amount);
    return num.toLocaleString('en-IN');
  }

  calculateTotal(data: any[]): string {
    const total = data.reduce((sum, item) => sum + parseFloat(item.amount || '0'), 0);
    return total.toLocaleString('en-IN');
  }

  getExpenseClass(expense: string): string {
    const expenseTypes: { [key: string]: string } = {
      'food': 'food-expense',
      'recharge': 'recharge-expense',
      'transport': 'transport-expense',
      'entertainment': 'entertainment-expense'
    };
    return expenseTypes[expense.toLowerCase()] || 'other-expense';
  }

  getPaymentClass(method: string): string {
    const paymentTypes: { [key: string]: string } = {
      'upi': 'upi-payment',
      'cash': 'cash-payment',
      'card': 'card-payment'
    };
    return paymentTypes[method.toLowerCase()] || 'other-payment';
  }

  getPaymentIcon(method: string): string {
    const icons: { [key: string]: string } = {
      'upi': 'upi-icon',
      'cash': 'cash-icon',
      'card': 'card-icon'
    };
    return icons[method.toLowerCase()] || 'other-icon';
  }

  getTotalExpenses(): string {
    const expenseSheet = this.sheetsData.find(sheet => sheet.title === 'Expense');
    if (!expenseSheet) return '0';
    const total = expenseSheet.data.reduce((sum: any, item: any) => sum + parseFloat(item.amount || '0'), 0);
    return total.toLocaleString('en-IN');
  }

  getTotalContributions(): string {
    const contributionSheet = this.sheetsData.find(sheet => sheet.title === 'Contribution');
    if (!contributionSheet) return '0';
    const total = contributionSheet.data.reduce((sum: any, item: any) => sum + parseFloat(item.amount || '0'), 0);
    return total.toLocaleString('en-IN');
  }

  getExpenseCount(): number {
    const expenseSheet = this.sheetsData.find(sheet => sheet.title === 'Expense');
    return expenseSheet ? expenseSheet.data.length : 0;
  }

  getContributionCount(): number {
    const contributionSheet = this.sheetsData.find(sheet => sheet.title === 'Contribution');
    return contributionSheet ? contributionSheet.data.length : 0;
  }

  getNetBalance(): number {
    const expenses = parseFloat(this.getTotalExpenses().replace(/,/g, ''));
    const contributions = parseFloat(this.getTotalContributions().replace(/,/g, ''));
    return contributions - expenses;
  }

  retry(): void {
    this.error = null;
    this.isLoading = true;
    this.getExpenses();
  }
}