<?php




//$dni = ["Pn", "Wt", "Sr", "Czw", "Pt", "Sb", "Nd"];
$dni = [];
$mc = 8; //date("n");
$rok = 2027; //date("Y");


$fmt = new IntlDateFormatter(
    'pl_PL',
    IntlDateFormatter::FULL,
    IntlDateFormatter::NONE,
    'Europe/Warsaw'
);
$fmt->setPattern('eeee');
$now = new DateTime();
for ($i = 1; $i <= 7; $i++) {
    $now->setDate(2027, 2, $i);
    array_push($dni, $fmt->format($now));
}


$puste = date("N", mktime(1, 1, 1, $mc, 1, $rok));
$len = date("t", mktime(1, 1, 1, $mc, 1, $rok));

$html = "<table border='1'><tr>";
for ($i = 0; $i < count($dni); $i++) {
    $html .= "<th>" . $dni[$i] . "</th>";
}
$licznik = 0;
$html .= "</tr><tr>";
for ($i = 1; $i < $puste; $i++) {
    $html .= "<td></td>";
    $licznik++;
}
for ($i = 1; $i <= $len; $i++) {
    $html .= "<td>$i</td>";
    $licznik++;
    if ($licznik % 7 == 0)
        $html .= "<tr>";
}
$html .= "</html>";
echo $html;
