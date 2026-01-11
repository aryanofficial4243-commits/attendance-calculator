function calculateAttendance() {

    const text = document.getElementById("erpData").value;
    const lines = text.split("\n");

    let totalPresent = 0;
    let totalAbsent = 0;

    for (let line of lines) {

        // line me Lecture ya Lab hona chahiye (real data row)
        if (!line.includes("Lecture") && !line.includes("Lab")) continue;

        // numbers extract karo
        let nums = line.match(/\d+(\.\d+)?/g);
        if (!nums) continue;

        /*
        Expected order in ERP rows:
        #, Present, OD, Makeup, Absent, Percentage
        Example:
        1 CDUL401 ... Lecture 4 0 0 2 66.67
        */

        let present = parseInt(nums[nums.length - 5]);
        let absent  = parseInt(nums[nums.length - 2]);

        if (!isNaN(present) && !isNaN(absent)) {
            totalPresent += present;
            totalAbsent  += absent;
        }
    }

    let totalLectures = totalPresent + totalAbsent;
    let percentage = (totalPresent / totalLectures) * 100;

    // lectures needed for 75%
    let needed = 0;
    let p = totalPresent;
    let t = totalLectures;

    while ((p / t) * 100 < 75) {
        p++;
        t++;
        needed++;
    }

    document.getElementById("output").innerHTML = `
        <b>Total Present:</b> ${totalPresent}<br>
        <b>Total Lectures:</b> ${totalLectures}<br>
        <b>Overall Attendance:</b> ${percentage.toFixed(2)}%<br><br>
        ${percentage >= 75
            ? "✅ You are SAFE (75% completed)"
            : `❌ You need <b>${needed}</b> more lectures`
        }
    `;
}
