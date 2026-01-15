fetch("districtWise.csv")
  .then(res => res.text())
  .then(data => {
    const rows = data.split("\n").slice(1);
    let states = [], values = [];

    rows.forEach(r => {
      const c = r.split(",");
      states.push(c[0]);
      values.push(parseInt(c[1]));
    });

    new Chart(document.getElementById("stateChart"), {
      type: "bar",
      data: {
        labels: states,
        datasets: [{
          label: "Total Enrollments",
          data: values
        }]
      }
    });
  });

fetch("age05.csv")
  .then(res => res.text())
  .then(data => {
    const rows = data.split("\n").slice(1);
    let states = [], values = [];

    rows.forEach(r => {
      const c = r.split(",");
      states.push(c[0]);
      values.push(parseInt(c[1]));
    });

    new Chart(document.getElementById("age05Chart"), {
      type: "bar",
      data: {
        labels: states,
        datasets: [{
          label: "Total Enrollments",
          data: values
        }]
      }
    });
  });

fetch("age517.csv")
  .then(res => res.text())
  .then(data => {
    const rows = data.split("\n").slice(1);
    let states = [], values = [];

    rows.forEach(r => {
      const c = r.split(",");
      states.push(c[0]);
      values.push(parseInt(c[1]));
    });

    new Chart(document.getElementById("age517Chart"), {
      type: "bar",
      data: {
        labels: states,
        datasets: [{
          label: "Total Enrollments",
          data: values
        }]
      }
    });
  });

fetch("age18.csv")
  .then(res => res.text())
  .then(data => {
    const rows = data.split("\n").slice(1);
    let states = [], values = [];

    rows.forEach(r => {
      const c = r.split(",");
      states.push(c[0]);
      values.push(parseInt(c[1]));
    });

    new Chart(document.getElementById("age18Chart"), {
      type: "bar",
      data: {
        labels: states,
        datasets: [{
          label: "Total Enrollments",
          data: values
        }]
      }
    });
  });

fetch("IndivudualTotal.csv")
  .then(res => res.text())
  .then(data => {
    const rows = data.split("\n").slice(1);
    let states = [], values = [];

    rows.forEach(r => {
      const c = r.split(",");
      states.push(c[0]);
      values.push(parseInt(c[1]));
    });

    new Chart(document.getElementById("IndividualChart"), {
      type: "bar",
      data: {
        labels: states,
        datasets: [{
          label: "Total Enrollments",
          data: values
        }]
      }
    });
  });

function calculateStats(values) {
  const sum = values.reduce((a, b) => a + b, 0);
  const max = Math.max(...values);
  const min = Math.min(...values);

  document.getElementById("sumVal").innerText = sum;
  document.getElementById("maxVal").innerText = max;
  document.getElementById("minVal").innerText = min;
}
calculateStats(values);


