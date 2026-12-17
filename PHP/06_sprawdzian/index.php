<style>
table, td, th {
    border: 1px solid black;
    border-collapse: collapse;
}
th, td {
    padding: 0.25em 0.5em;
}
th {
    background: cornflowerblue;
}
</style>
<form>
    <select name="priority">
        <option value="0">wszystkie</option>
        <option>1</option>
        <option>2</option>
        <option>3</option>
    </select>
    <button type="submit">Filtruj</button>
</form>
<?php
$mysqli = new mysqli("localhost","root","","todo_app");

$query = "";

if (isset($_GET['priority'])) {
    if ($_GET['priority'] == 0) {
        $query = "SELECT id, nazwa, data_dodania, status, priorytet, DATEDIFF(CURDATE(), zadania.data_dodania) AS dni_od_dodania FROM zadania ORDER BY data_dodania ASC;";
    }
    else {
        $query = "SELECT id, nazwa, data_dodania, status, priorytet, DATEDIFF(CURDATE(), zadania.data_dodania) AS dni_od_dodania FROM zadania WHERE priorytet LIKE $_GET[priority] ORDER BY data_dodania ASC;";
        // $query = "SELECT * FROM zadania WHERE priorytet LIKE $_GET[priority] ORDER BY data_dodania ASC;";
    }
}
else {
    $query = "SELECT id, nazwa, data_dodania, status, priorytet, DATEDIFF(CURDATE(), zadania.data_dodania) AS dni_od_dodania FROM zadania ORDER BY data_dodania ASC;";
}

if (isset($_POST['markComp'])) {
    $stmt = $mysqli->prepare("UPDATE zadania SET status='zrobione' WHERE id='$_POST[markComp]';");
    $stmt->execute();
}

if (isset($_POST['delTask'])) {
    $stmt = $mysqli->prepare("DELETE FROM zadania WHERE id='$_POST[delTask]';");
    $stmt->execute();
}

$result = $mysqli->query($query);

$html = "<form method=\"post\"><table><tr>
<th>Id</th>
<th>Nazwa</th>
<th>Data dodania</th>
<th>Dni od dodania</th>
<th>Status</th>
<th>Priorytet</th><th></th><th></th></tr>";

while ($row = mysqli_fetch_assoc($result)) {
    $html .= "<tr style=\"background:";
    $html .= $row['status'] == "nowe" ? "red" : "lightgreen";
    $html .= ";\"><td>$row[id]</td><td>$row[nazwa]</td><td>$row[data_dodania]</td><td>$row[dni_od_dodania]</td><td>$row[status]</td><td>$row[priorytet]</td><td>";
    $html .= $row['status'] == "nowe" ? "<button name=\"markComp\" value=".$row['id'].">Oznacz jako zrobione</button>" : "";
    $html .= "</td><td>";
    $html .= "<button name=\"delTask\" value=".$row['id'].">Usuń</button>";
    $html .= "</td></tr>";
}
$html .= "</table></form>";
echo $html;
?>
