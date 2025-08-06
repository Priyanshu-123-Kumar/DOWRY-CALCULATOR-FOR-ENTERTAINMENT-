function calculateWorth() {
    const name = document.getElementById("name").value.trim();
    const age = parseInt(document.getElementById("age").value);
    const salary = parseInt(document.getElementById("salary").value);
    const job = document.getElementById("job").value;
    const education = document.getElementById("education").value;
    const family = document.getElementById("family").value;
    const gender = document.getElementById("gender").value;
  
    const chai = document.getElementById("chai").value;
    const cattles = document.getElementById("cattles").value;
    const property = document.getElementById("property").value;
  
    if (!name || isNaN(age) || isNaN(salary)) {
      Swal.fire({ icon: 'warning', html: '<b>Please fill all required fields properly.</b>' });
      return;
    }
  
    if (age < 1 || age > 100) {
      Swal.fire({ icon: 'error', html: '<b>Please enter a valid age between 1 and 100.</b>' });
      return;
    }
  
    if (age < 18) {
      Swal.fire({ icon: 'info', html: '<b>🚫 You\'re too young for this! Focus on studies, not shaadi! 😅</b>' });
      return;
    }

    if (age > 50) {
        Swal.fire({
          icon: 'info',
          html: '<b>🚫 Ladki ki Jindagi Barbaad n kare , Aap Swarg Jaane ki taiyari kre !! </b>'
        });
        return;
      }
  
  
    if (gender === "female") {
      Swal.fire({ icon: 'info', html: '<b>👰 Aap ladki wale h bhai, Aapko dahej dena padega!! 😅</b>' });
      document.getElementById("output").style.display = "none";
      return;
    }
  
    if (job === "berozgar") {
      Swal.fire({ icon: 'error', html: '<b>😤 Naukri Dhundiye, Chokri Nhi !!</b>' });
      document.getElementById("output").style.display = "none";
      return;
    }
  
    // Dowry Score Calculation
    let score = 0;
  
    // Age
    if (age >= 25 && age <= 32) score += 20;
    else if (age < 25) score += 10;
    else score += 5;
  
    // Salary
    score += salary / 1000;
  
    // Job
    const jobScore = {
      govt: 70,
      private: 30,
      startup: 25,
      freelancer: 20,
      none: 5,
      berozgar: 0
    };
    score += jobScore[job];
  
    // Education
    const eduScore = {
      phd: 40,
      masters: 30,
      bachelors: 20,
      diploma: 10,
      school: 5
    };
    score += eduScore[education];
  
    // Family Background
    const famScore = {
      rich: 40,
      middle: 20,
      struggling: 10
    };
    score += famScore[family];
  
    // 🧠 Shaadi IQ Test bonus logic
  
    // Chai bonus
    if (chai === "yes") score += 15;
    else if (chai === "little") score += 5;
    else if (chai === "no") score -= 10;
  
    // Cattle bonus
    if (cattles === "1-2") score += 10;
    else if (cattles === "3-5") score += 20;
    else if (cattles === "6+") score += 30;
  
    // Property bonus
    if (property === "1") score += 15;
    else if (property === "2-3") score += 30;
    else if (property === "4+") score += 50;
  
    // Final Dowry Message
    let worthMessage = "";
    if (score >= 200) {
      worthMessage = `<b>2 Fortuners, dairy farm & villa in Noida! 💸</b>`;
    } else if (score >= 150) {
      worthMessage = `<b>1 Thar & 3 gold chains</b>`;
    } else if (score >= 100) {
      worthMessage = `<b>1 iPhone and a Royal Enfield</b>`;
    } else if (score >= 60) {
      worthMessage = `<b>A bicycle and 2 goats (on EMI) 🐐</b>`;
    } else {
      worthMessage = `<b>Nothing! Try self-improvement. 😅</b>`;
    }
  
    Swal.fire({
        icon: 'success',
        title: `🎉 Congratulations, ${name}!`,
        html: `${worthMessage}<br><br>🚫 <i>Reminder: Dahej is legal kyunki it is used by the girls only "Mujhe kya main toh office jaunga"</i>`
      });
  
    document.getElementById("output").style.display = "none";
  }
  