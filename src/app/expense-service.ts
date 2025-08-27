import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private sheetUrl = "https://sheets.googleapis.com/v4/spreadsheets/1DMTenA-OKOTVN12mL72zMEaYrmI0Tn21_LMZY9-eLNs/values:batchGet?ranges=Expense&ranges=Contribution&key=AIzaSyAZcTTPYhuN1Q2YCxNtAOxB3wIat-D3cGs";

  constructor(private http: HttpClient) { }

  getExpenses() {
    return this.http.get(this.sheetUrl);
  }
}
