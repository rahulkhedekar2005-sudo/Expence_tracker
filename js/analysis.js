let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

function drawChart(){
    let filter = document.getElementById("filter").value;
    let data = {};

    expenses.forEach(e=>{
        let key = filter === "year" ? e.date.slice(0,4) : e.date.slice(0,7);
        data[key] = (data[key] || 0) + Number(e.amount);
    });

    // metrics
    const total = expenses.reduce((s,e)=>s+Number(e.amount),0);
    const highest = Math.max(0, ...expenses.map(e=>Number(e.amount)));
    document.getElementById('total').innerText = `₹ ${total}`;
    document.getElementById('highest').innerText = `₹ ${highest}`;

    if(chart) chart.destroy();

    const labels = Object.keys(data);
    const values = Object.values(data);

    const ctx = document.getElementById('chart').getContext('2d');
    const gradient = ctx.createLinearGradient(0,0,0,400);
    gradient.addColorStop(0,'rgba(109,40,217,0.8)');
    gradient.addColorStop(1,'rgba(6,182,212,0.2)');

    chart = new Chart(ctx,{
        type:'bar',
        data:{
            labels:labels,
            datasets:[{data:values, backgroundColor:gradient, borderRadius:8}]
        },
        options:{
            responsive:true,
            maintainAspectRatio:false,
            plugins:{legend:{display:false}},
            scales:{x:{grid:{display:false}}, y:{grid:{color:'#f0f0f0'}}}
        }
    });
}

drawChart();

// ensure chart redraws on resize (helps during device rotation / responsive testing)
window.addEventListener('resize', ()=>{ if(chart) chart.resize(); });
