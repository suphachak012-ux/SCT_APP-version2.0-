function calculateTax() {
    const income = Number(document.getElementById('annual-income').value) || 0;
    const deduction = Number(document.getElementById('deduction').value) || 0;
    
    // เงินได้สุทธิ = รายได้ทั้งหมด - ค่าลดหย่อน
    let netIncome = income - deduction;
    let tax = 0;

    if (netIncome <= 150000) {
        tax = 0;
    } else if (netIncome <= 300000) {
        tax = (netIncome - 150000) * 0.05;
    } else if (netIncome <= 500000) {
        tax = (150000 * 0.05) + (netIncome - 300000) * 0.10;
    } else if (netIncome <= 750000) {
        tax = (150000 * 0.05) + (200000 * 0.10) + (netIncome - 500000) * 0.15;
    } else if (netIncome <= 1000000) {
        tax = (150000 * 0.05) + (200000 * 0.10) + (250000 * 0.15) + (netIncome - 750000) * 0.20;
    } else if (netIncome <= 2000000) {
        tax = (150000 * 0.05) + (200000 * 0.10) + (250000 * 0.15) + (250000 * 0.20) + (netIncome - 1000000) * 0.25;
    } else if (netIncome <= 5000000) {
        tax = (150000 * 0.05) + (200000 * 0.10) + (250000 * 0.15) + (250000 * 0.20) + (1000000 * 0.25) + (netIncome - 2000000) * 0.30;
    } else {
        tax = (150000 * 0.05) + (200000 * 0.10) + (250000 * 0.15) + (250000 * 0.20) + (1000000 * 0.25) + (3000000 * 0.30) + (netIncome - 5000000) * 0.35;
    }

    // แสดงผลลัพธ์
    const formattedTax = tax.toLocaleString(undefined, {minimumFractionDigits: 2});
    document.getElementById('tax-result').innerText = formattedTax;
    document.getElementById('profile-tax').innerText = formattedTax + ' บาท';
}
