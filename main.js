
//https://api.openweathermap.org/data/2.5/weather?q=Cairo&appid=ff019d6962ed55928366a17eeb00e20b&units=metric&lang=ar


function getWeather() {
  const city = document.getElementById("cityInput").value;
  const resultDiv = document.getElementById("result");

  if (city === "") {
    resultDiv.innerHTML = "❗ اكتب اسم المدينة أولًا";
    return;
  }

  const key = "fdf589d18071e7c7b42ffba85fa91f7d";

  // استخدام اسم المدينة بدل الإحداثيات
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric&lang=ar`)
    .then(res => res.json())
    .then(data => {
      if (data.cod === "404" || data.cod === 404) {
        resultDiv.innerHTML = "المدينة غير موجودة ❌";
        return;
      }

      resultDiv.innerHTML = `
        <h3>الطقس في ${data.name}</h3>
        <p>درجة الحرارة: ${data.main.temp}°C</p>
        <p>الحالة: ${data.weather[0].description}</p>
        <p>سرعة الرياح: ${data.wind.speed} م/ث</p>
      `;
    })
    .catch(err => {
      resultDiv.innerHTML = "⚠ خطأ في الاتصال بالـ API";
      console.log(err);
    });
}
