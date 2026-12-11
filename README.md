# Student Scholarship Eligibility System

**Instructor:** Sir Muhammad Waleed Shehbaz  
**Author:** Muhammad Israr  
**GitHub Username:** `muhammadisrar44`  
**Email:** `muhammadisrar0328@gmail.com`  
**Portfolio:** [https://www.muhammadisrar.online](https://www.muhammadisrar.online)  
**Repository:** [https://github.com/Muhammadisrar44/student-scholarship-eligibility-system.git](https://github.com/Muhammadisrar44/student-scholarship-eligibility-system.git)  

---

## 1. Project Overview

This repository contains the complete implementation of the **Student Scholarship Eligibility System** developed for the **Conditions and Loops Assessment**. The Python command-line application (`student_scholarship_system.py`) evaluates whether a student qualifies for a university scholarship based on academic marks, attendance percentage, and monthly family income using conditional statements (`if`, `elif`, `else`) and strict input validation.

Alongside the core Python application, an interactive, white-background, mobile-responsive **Web Portal (`web_ui/`)** was built using **HTML, CSS, and JavaScript** so users can test sample scenarios, inspect policy rules on demand, view live threshold indicators, and export printable evaluation slips.

---

## 2. Program Description & Assignment Rules Implemented

### Core Python Program (`student_scholarship_system.py`)
- **User Inputs:** Prompts for the student's full name, academic marks (`%`), class attendance (`%`), and monthly family income (`Rs.`).
- **Strict Input Validation:**
  - Rejects empty names and control characters, trims extra spaces, and formats names cleanly in title case.
  - Validates that marks and attendance are finite numeric values strictly within `0` to `100`.
  - Ensures monthly family income is a valid non-negative number (`>= 0`).
- **Eligibility Rules (`if`, `elif`, `else`):**
  - Academic Marks must be **at least 80%** (`marks >= 80`).
  - Class Attendance must be **at least 85%** (`attendance >= 85`).
  - Monthly Family Income must be **Rs. 50,000 or less** (`income <= 50000`).
- **Scholarship Tier Classification:**
  - If eligible and marks are **90% or above** (`>= 90`) → **Full Scholarship** (100% tuition fee waiver).
  - If eligible and marks are **80% to 89.99%** → **Partial Scholarship** (50% tuition fee waiver).
- **Exact Rejection Reason Reporting:** When a student is not eligible, the program reports every specific rule that was not satisfied rather than showing a generic rejection message.
- **Formatted Evaluation Report:** Displays a structured scholarship evaluation report in the terminal and optionally saves an HTML evaluation slip.

---

## 3. Extra Improvements Built with HTML, CSS & JavaScript (`web_ui/`)

- **Interactive Rule Pill Buttons:** Provides three compact pill buttons (**Academic Marks**, **Attendance**, **Family Income**) that open a clean rule details popover when clicked and close cleanly on toggle or outside click.
- **Quick Test Scenario Cards:** Includes one-click scenario cards (**Full Scholarship**, **Partial Scholarship**, **Ineligible Case**) to populate and evaluate test applicants immediately.
- **Live Threshold Badges & Input Validation:** Updates field status badges in real time as marks, attendance, or income values are entered.
- **Printable Slip & HTML Export:** Supports printing/saving as PDF and downloading a standalone HTML evaluation slip.
- **Mobile-Responsive & Secure UI/UX:** Styled with a clean white background, Royal Navy and Amber accents, responsive CSS Grid/Flexbox layouts across mobile, tablet, and desktop screens, Content Security Policy (CSP) headers, and safe HTML escaping.
- **Developer Footer Links:** Features quick-access buttons for Portfolio Website, Email, and GitHub profile.

---

## 4. Python Concepts Used

- **Conditional Statements:** `if`, `elif`, and `else` for eligibility checks, scholarship tier selection, and failure reason reporting.
- **Validation Loops & Error Handling:** `while True` loops paired with `try / except ValueError` and `math.isfinite()` to handle invalid or out-of-range inputs gracefully.
- **Variables, Comparison & Arithmetic Operators:** `>=`, `<=`, `<`, `>`, `round()`, and formatted f-strings.
- **Modular Functions:** Dedicated, well-commented functions (`sanitize_text`, `get_valid_student_name`, `get_valid_percentage`, `get_valid_income`, `evaluate_scholarship`, `build_report_text`, and `export_html_slip`).

---

## 5. How to Run the Program

1. Open a terminal in the project root folder (`D:\student-scholarship-eligibility-system`) and run:
   ```bash
   python student_scholarship_system.py