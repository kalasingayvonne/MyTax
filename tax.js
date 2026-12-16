document
  .getElementById("tax_form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

 let basic_salary = Number(document.getElementById("basic_salary").value)
    let benefits = Number(document.getElementById("benefits").value)



//TASK 15 GROSS SALARY

function calculate_gross(basic, benefits) {
    return basic + benefits
}

 let gross_salary = calculate_gross(basic_salary, benefits);
    document.getElementById("gross").innerHTML = gross_salary;

function calculate_nhif(gross) {
    let nhif
    if (gross < 6000) {
        nhif = 150
    } else if (gross < 8000) {
        nhif = 300
    } else if (gross < 12000) {
        nhif = 400
    } else if (gross < 15000) {
        nhif = 500
    } else if (gross < 20000) {
        nhif = 600
    } else if (gross < 25000) {
        nhif = 750
    } else if (gross < 30000) {
        nhif = 850
    } else if (gross < 35000) {
        nhif = 900
    } else if (gross < 40000) {
        nhif = 950
    } else if (gross < 45000) {
        nhif = 1000
    } else if (gross < 50000) {
        nhif = 1100
    } else if (gross < 60000) {
        nhif = 1200
    } else if (gross < 70000) {
        nhif = 1300
    } else if (gross < 80000) {
        nhif = 1400
    } else if (gross < 90000) {
        nhif = 1500
    } else if (gross < 100000) {
        nhif = 1600
    } else {
        nhif = 1700
    }
    return nhif
}

  let nhif = calculate_nhif(gross_salary)
    document.getElementById('nhif').innerHTML = nhif



//TASK 16: NSSF is 6% of the gross salary, but only up to 18,000 can be used
function calculate_nssf(gross) {
    let nssf_base = gross
    if (gross > 18000) {
        nssf_base = 18000
    }
    let nssf = nssf_base * 0.06
    return nssf
}

let nssf = calculate_nssf(gross_salary)
    document.getElementById('nssf').innerHTML = nssf

//Task 17: NHDF = gross_salary * 0.015
function calculate_nhdf(gross) {
    let nhdf = gross * 0.015
    return nhdf
}

let nhdf = calculate_nhdf(gross_salary)
    document.getElementById('nhdf').innerHTML = nhdf


//Task 18: taxable_income = gross salary - (NSSF + NHDF + NHIF)

function calculate_taxable_income(gross, nssf, nhdf, nhif) {
    let taxable_income = gross - (nssf + nhdf + nhif)
    return taxable_income
}


let taxable_income = calculate_taxable_income(gross_salary,nssf,nhdf,nhif)
    document.getElementById('taxable_income').innerHTML = taxable_income



//TASK 19: PAYE
function calculate_paye(taxable_income) {
    let tax = 0
    let personal_relief = 2400

    if (taxable_income <= 24000) {
        tax = taxable_income * 0.10
    } else if (taxable_income <= 32333) {
        tax = 24000 * 0.10 + (taxable_income - 24000) * 0.25
    } else if (taxable_income <= 500000) {
        tax = 24000 * 0.10 + 8333 * 0.25 + (taxable_income - 32333) * 0.30
    } else if (taxable_income <= 800000) {
        tax = 24000 * 0.10 + 8333 * 0.25 + 467667 * 0.30 + (taxable_income - 500000) * 0.325
    } else {
        tax = 24000 * 0.10 + 8333 * 0.25 + 467667 * 0.30 + 300000 * 0.325 + (taxable_income - 800000) * 0.35
    }

    let paye = tax - personal_relief
    if (paye < 0) {
        paye = 0
    }
    return paye
}


let paye = calculate_paye(gross_salary)
    document.getElementById('paye').innerHTML = paye




//Task 20: net_salary = gross_salary - (nhif + nhdf + nssf + paye)
function calculate_net_salary(gross, nhif, nhdf, nssf, paye) {
    let net_salary = gross - (nhif + nhdf + nssf + paye)
    return net_salary
}



let net_salary = calculate_net_salary(gross_salary,nhif,nhdf,nssf,paye)
    document.getElementById('net_salary').innerHTML = net_salary





 });
