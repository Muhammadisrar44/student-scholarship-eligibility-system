# Student Scholarship Eligibility System (Task 1 — Conditions and Loops Assessment)

**Instructor:** Sir Muhammad Waleed Shehbaz  
**Author:** Muhammad Israr  
**GitHub Username:** `muhammadisrar44`  
**Email:** `muhammadisrar0328@gmail.com`  
**Portfolio:** [https://www.muhammadisrar.online](https://www.muhammadisrar.online)  
**Repository:** [https://github.com/Muhammadisrar44/student-scholarship-eligibility-system.git](https://github.com/Muhammadisrar44/student-scholarship-eligibility-system.git)  

---

## 1. Project Overview

This repository contains the complete implementation of **Task 1: Student Scholarship Eligibility System** from the **Conditions and Loops Assessment**. The Python command-line application (`student_scholarship_system.py`) evaluates whether a student qualifies for a university scholarship based on academic marks, attendance percentage, and monthly family income using conditional logic (`if`, `elif`, `else`) and strict input validation.

Alongside the core Python program, I also built an interactive, white-background, mobile-responsive **Web Portal (`web_ui/`)** using **HTML, CSS, and JavaScript** so applicants and reviewers can test scenarios, inspect rules interactively, and export printable evaluation slips.

---

## 2. Program Description & Assignment Rules Implemented

### Core Python Program (`student_scholarship_system.py`)
* **User Inputs:** Prompts for the student's full name, academic marks (`%`), class attendance (`%`), and monthly family income (`Rs.`).
* **Strict Input Validation:**
  * Rejects empty names and control characters, cleaning whitespace with `.strip()` and formatting in title case.
  * Validates that marks and attendance are numeric values strictly within `0` to `100`.
  * Ensures monthly family income is a valid non-negative number (`>= 0`).
* **Eligibility Rules (`if`, `elif`, `else`):**
  * Academic Marks must be **at least 80%** (`marks >= 80`).
  * Class Attendance must be **at least 85%** (`attendance >= 85`).
  * Monthly Family Income must be **Rs. 50,000 or less** (`income <= 50000`).
* **Scholarship Tier Classification:**
  * If eligible and marks are **90% or above** (`>= 90`) → **Full Scholarship** (100% tuition waiver).
  * If eligible and marks are **80% to 89.99%** → **Partial Scholarship** (50% tuition waiver).
* **Exact Rejection Reason Reporting:** If any rule fails, the program lists every specific condition that was not met rather than giving a generic rejection.
* **Formatted Evaluation Report:** Prints a clean terminal report and optionally exports an XSS-safe HTML evaluation slip.

---

## 3. Extra Improvements Built with HTML, CSS & JavaScript (`web_ui/`)

* **Interactive Rule Pill Buttons:** Replaced static rule clutter in the header with three compact interactive pill buttons (**Academic Marks**, **Attendance**, **Family Income**) that open a clean rule details popover on click.
* **Quick Test Scenario Cards:** Added one-click preset cards (**Full Scholarship**, **Partial Scholarship**, **Ineligible Case**) for instant demonstration.
* **Live Threshold Badges & Input Validation:** Real-time field feedback pills show whether entered values meet university thresholds before evaluation.
* **Printable Slip & PDF Export:** Users can download a standalone `.html` evaluation slip or print/save the report directly as a PDF.
* **Mobile-Responsive & Secure UI/UX:** Built with a clean white background, Royal Navy & Amber accents, Content Security Policy (CSP) headers, HTML escaping, and responsive CSS Grid/Flexbox layouts for mobile, tablet, and desktop devices.
* **Developer Footer Links:** Includes direct quick-access buttons to Portfolio Website, Email, and GitHub profile.

---

## 4. Python Concepts Used

* **Conditional Statements:** `if`, `elif`, `else` for multi-condition eligibility checks, tier classification, and exact failure reason collection.
* **Validation Loops & Exception Handling:** `while True` loops combined with `try / except ValueError` and `math.isfinite()` to prevent crashes on invalid or out-of-range inputs.
* **Variables, Arithmetic & Comparison Operators:** `>=`, `<=`, `<`, `>`, rounding (`round()`), and formatted f-strings.
* **Modular Functions:** Separate single-responsibility functions (`sanitize_text`, `get_valid_student_name`, `get_valid_percentage`, `get_valid_income`, `evaluate_scholarship`, `build_report_text`, `export_html_slip`) with clear comments.

---

## 5. How to Run the Program

1. Open a terminal in the project root folder (`D:\student-scholarship-eligibility-system`):
   ```bash
   python student_scholarship_system.py