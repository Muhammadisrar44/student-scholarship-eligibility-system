import html
import math
from pathlib import Path

# Scholarship policy thresholds
MIN_ELIGIBLE_MARKS = 80.0
FULL_SCHOLARSHIP_MARKS = 90.0
MIN_ELIGIBLE_ATTENDANCE = 85.0
MAX_ELIGIBLE_INCOME = 50000.0


def sanitize_text(raw_value):
    # Strip outer whitespace and reject ASCII control characters for safe terminal/HTML output.
    if not isinstance(raw_value, str):
        return ""
    cleaned = raw_value.strip()
    if any(ord(ch) < 32 or ord(ch) == 127 for ch in cleaned):
        return ""
    return " ".join(cleaned.split())


def get_valid_student_name():
    # Prompt until a non-empty student name is entered.
    while True:
        name = sanitize_text(input("Enter Student Name: "))
        if name:
            return name.title()
        print("Invalid input. Student name cannot be empty.")


def get_valid_percentage(label):
    # Prompt until a valid percentage between 0 and 100 is entered.
    while True:
        raw_input = sanitize_text(input(f"Enter {label} (0 - 100%): "))
        try:
            value = float(raw_input)
        except ValueError:
            print(f"Invalid input. Please enter a numeric value for {label}.")
            continue

        if not math.isfinite(value) or value < 0 or value > 100:
            print(f"Out of range. {label} must be between 0 and 100.")
            continue

        return round(value, 2)


def get_valid_income():
    # Prompt until a non-negative monthly family income in Rs. is entered.
    while True:
        raw_income = sanitize_text(input("Enter Monthly Family Income (Rs.): "))
        try:
            income = float(raw_income)
        except ValueError:
            print("Invalid input. Please enter a valid numeric amount in Rs.")
            continue

        if not math.isfinite(income) or income < 0:
            print("Invalid amount. Monthly family income cannot be negative.")
            continue

        return round(income, 2)


def evaluate_scholarship(marks, attendance, monthly_income):
    # Evaluate scholarship eligibility, tier (Full/Partial), and exact failure reasons using if/elif/else.
    reasons = []

    if marks < MIN_ELIGIBLE_MARKS:
        reasons.append(f"Marks ({marks:.2f}%) are below the required {MIN_ELIGIBLE_MARKS:.0f}%.")

    if attendance < MIN_ELIGIBLE_ATTENDANCE:
        reasons.append(f"Attendance ({attendance:.2f}%) is below the required {MIN_ELIGIBLE_ATTENDANCE:.0f}%.")

    if monthly_income > MAX_ELIGIBLE_INCOME:
        reasons.append(
            f"Monthly family income (Rs. {monthly_income:,.2f}) exceeds the Rs. {MAX_ELIGIBLE_INCOME:,.0f} limit."
        )

    if len(reasons) == 0:
        is_eligible = True
        if marks >= FULL_SCHOLARSHIP_MARKS:
            scholarship_tier = "Full Scholarship"
            remarks = "Congratulations! You qualify for a 100% tuition fee waiver."
        elif marks >= MIN_ELIGIBLE_MARKS:
            scholarship_tier = "Partial Scholarship"
            remarks = "Congratulations! You qualify for a 50% partial tuition scholarship."
        else:
            scholarship_tier = "None"
            remarks = "Not eligible."
    else:
        is_eligible = False
        scholarship_tier = "Not Eligible"
        remarks = "Application did not meet one or more university scholarship criteria."

    return {
        "is_eligible": is_eligible,
        "scholarship_tier": scholarship_tier,
        "reasons": reasons,
        "remarks": remarks,
    }


def build_report_text(student_name, marks, attendance, monthly_income, evaluation):
    # Format a structured university scholarship evaluation report for terminal display.
    border = "=" * 64
    divider = "-" * 64
    status_label = "ELIGIBLE" if evaluation["is_eligible"] else "NOT ELIGIBLE"

    lines = [
        f"\n{border}",
        "          UNIVERSITY SCHOLARSHIP EVALUATION REPORT",
        border,
        f"Student Name          : {student_name}",
        f"Academic Marks        : {marks:.2f}%   (Min Required: {MIN_ELIGIBLE_MARKS:.0f}%)",
        f"Class Attendance      : {attendance:.2f}%   (Min Required: {MIN_ELIGIBLE_ATTENDANCE:.0f}%)",
        f"Monthly Family Income : Rs. {monthly_income:,.2f}   (Max Limit: Rs. {MAX_ELIGIBLE_INCOME:,.0f})",
        divider,
        f"Eligibility Status    : {status_label}",
        f"Scholarship Award     : {evaluation['scholarship_tier']}",
        f"Summary               : {evaluation['remarks']}",
    ]

    if not evaluation["is_eligible"]:
        lines.append(divider)
        lines.append("Exact Reason(s) for Ineligibility:")
        for index, reason in enumerate(evaluation["reasons"], start=1):
            lines.append(f"  {index}. {reason}")

    lines.append(border)
    return "\n".join(lines)


def export_html_slip(student_name, marks, attendance, monthly_income, evaluation):
    # Export a clean, XSS-safe printable HTML scholarship evaluation slip.
    safe_name = html.escape(student_name)
    safe_tier = html.escape(evaluation["scholarship_tier"])
    safe_remarks = html.escape(evaluation["remarks"])

    badge_bg = "#dcfce7" if evaluation["is_eligible"] else "#fee2e2"
    badge_color = "#166534" if evaluation["is_eligible"] else "#991b1b"
    status_text = "ELIGIBLE" if evaluation["is_eligible"] else "NOT ELIGIBLE"

    if evaluation["is_eligible"]:
        details_block = (
            '<div class="notice ok"><strong>All Criteria Met:</strong> '
            f"{safe_remarks}</div>"
        )
    else:
        items = "".join(f"<li>{html.escape(r)}</li>" for r in evaluation["reasons"])
        details_block = (
            '<div class="notice fail"><strong>Reason(s) for Ineligibility:</strong>'
            f"<ul>{items}</ul></div>"
        )

    output_dir = Path(__file__).resolve().parent / "exported_slips"
    output_dir.mkdir(exist_ok=True)
    safe_slug = "".join(ch.lower() if ch.isalnum() else "_" for ch in student_name).strip("_") or "student"
    file_path = output_dir / f"scholarship_report_{safe_slug}.html"

    html_doc = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Scholarship Report - {safe_name}</title>
<style>
  body {{ font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #ffffff; color: #1f2937; margin: 0; padding: 28px; }}
  .slip {{ max-width: 680px; margin: 0 auto; border: 1px solid #d1d5db; border-radius: 10px; padding: 28px; }}
  .header {{ display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f766e; padding-bottom: 14px; gap: 12px; flex-wrap: wrap; }}
  .header h1 {{ margin: 0; font-size: 20px; color: #111827; }}
  .badge {{ padding: 6px 14px; border-radius: 999px; font-weight: 700; font-size: 13px; background: {badge_bg}; color: {badge_color}; }}
  .grid {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin: 20px 0; }}
  .item {{ border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; background: #f9fafb; }}
  .item span {{ display: block; font-size: 12px; color: #6b7280; }}
  .item strong {{ font-size: 16px; color: #111827; }}
  .notice {{ padding: 14px; border-radius: 8px; font-size: 14px; line-height: 1.5; }}
  .notice.ok {{ background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; }}
  .notice.fail {{ background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; }}
  .notice ul {{ margin: 8px 0 0 18px; padding: 0; }}
</style>
</head>
<body>
  <div class="slip">
    <div class="header">
      <h1>University Scholarship Evaluation Slip</h1>
      <span class="badge">{status_text} &bull; {safe_tier}</span>
    </div>
    <div class="grid">
      <div class="item"><span>Student Name</span><strong>{safe_name}</strong></div>
      <div class="item"><span>Award Category</span><strong>{safe_tier}</strong></div>
      <div class="item"><span>Academic Marks</span><strong>{marks:.2f}%</strong></div>
      <div class="item"><span>Attendance Rate</span><strong>{attendance:.2f}%</strong></div>
      <div class="item"><span>Monthly Family Income</span><strong>Rs. {monthly_income:,.2f}</strong></div>
      <div class="item"><span>Policy Limits</span><strong>&ge;80% Marks | &ge;85% Att. | &le;Rs. 50,000</strong></div>
    </div>
    {details_block}
  </div>
</body>
</html>
"""
    file_path.write_text(html_doc, encoding="utf-8")
    return str(file_path)


def main():
    # Run the Student Scholarship Eligibility System workflow.
    print("=== Student Scholarship Eligibility System ===")
    student_name = get_valid_student_name()
    marks = get_valid_percentage("Academic Marks")
    attendance = get_valid_percentage("Attendance")
    monthly_income = get_valid_income()

    evaluation = evaluate_scholarship(marks, attendance, monthly_income)
    report = build_report_text(student_name, marks, attendance, monthly_income, evaluation)
    print(report)

    export_choice = sanitize_text(input("\nSave printable HTML slip? (y/n): ")).lower()
    if export_choice in ("y", "yes"):
        saved_file = export_html_slip(student_name, marks, attendance, monthly_income, evaluation)
        print(f"Report saved to: {saved_file}")


if __name__ == "__main__":
    main()