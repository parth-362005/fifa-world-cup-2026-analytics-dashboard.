function predictWinner() {

    const team1 = document.getElementById("team1").value;
    const team2 = document.getElementById("team2").value;

    const teams = [team1, team2];

    const winner = teams[Math.floor(Math.random() * teams.length)];

    document.getElementById("result").innerHTML =
        "🏆 Predicted Winner: " + winner;
}