# TaxWise Kenya: Salary Calculator

A web calculator that turns a basic salary and benefits into gross pay, NHIF, NSSF,
housing levy (NHDF), taxable income, PAYE and net pay, using Kenyan rates.

**Live demo:** taxwise-kalasingayvonne.netlify.app

![Screenshot of the calculator]
<img width="1843" height="892" alt="image" src="https://github.com/user-attachments/assets/b458c325-0b39-4be3-9965-9c69f617c51a" />


## Features
- Each deduction is its own small JavaScript function
- Handles the NSSF cap (6% of the first KES 18,000) and the PAYE tax bands with personal relief
- Results table that updates when you submit the form
- Responsive page, built with Bootstrap
- Explains how each deduction is worked out, plus recent Kenyan tax changes

## Built with
HTML, CSS, JavaScript and Bootstrap

## Run it on your computer
1. Download or clone this repo
2. Open `index.html` in your browser

## How the calculation works
Gross = basic + benefits. NHIF comes from a band table, NSSF is 6% of gross up to
KES 18,000, and the housing levy is 1.5% of gross. Taxable income is gross minus those
three. PAYE is charged in bands, minus a KES 2,400 personal relief. Net pay is gross minus
NHIF, NSSF, the housing levy and PAYE.

Note: the rates follow a course assignment, including the older NHIF table. Real payslips
now use SHIF and updated NSSF limits.

## Author
Yvonne Kalasinga, [GitHub](https://github.com/kalasingayvonne)
