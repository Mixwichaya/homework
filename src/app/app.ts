import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";

// (เราไม่ต้อง import component ลูกๆ แล้ว เพราะเราจะใช้ไฟล์เดียว)

@Component({
  selector: 'app-root',  // 👈 กลับมาเป็นตัวแม่ 'app-root'
  standalone: true,
  imports: [RouterOutlet], // 👈 ปล่อยให้ว่างไว้
  templateUrl: './app.html', // 👈 ชี้ไปที่ app.html
  styleUrls: ['./app.css']   // 👈 ชี้ไปที่ app.css
})
export class AppComponent { // 👈 นี่คือคลาสที่ main.ts มองหา
  title = 'car-rental';
}