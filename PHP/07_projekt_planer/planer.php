<style>
    <?php include('style.css') ?>
</style>
<?php
include 'connection.php';
$conn = mysqli_connect($address, $user, $pass, $db);

$locale = 'pl_PL';
$timezone = 'Europe/Warsaw';
$date = new DateTime();
$date->setTimestamp(time());

$month = isset($_POST['month']) ? $_POST['month'] : "";
$year = isset($_POST['year']) ? $_POST['year'] : "";

$month_st_day = date("N", mktime(1, 1, 1, $mc, 1, $rok));
$month_len = date("t", mktime(1, 1, 1, $mc, 1, $rok));

$dni = [];

$locale_formatter = new IntlDateFormatter(
    $locale,
    IntlDateFormatter::LONG,
    IntlDateFormatter::NONE,
    $timezone,
);

$now = new DateTime();
$locale_formatter->setPattern('E');
echo "<tr>";
for ($i = 1; $i <= 7; $i++) {
    array_push($dni, $locale_formatter->format($now->setDate(1, 1, $i)));
}
echo "</tr>";
// echo ($local)
?>

<form method="post">
    <select name="month" onchange="">
        <?php
        for ($month = 1; $month <= 12; $month++) {
            $locale_formatter->setPattern('LLLL');
            echo "<option value=\"$month\">" . $locale_formatter->format(mktime(1, 1, 1, $month, 1, 1));
        }
        ;
        ?>
    </select>
    <select name="year">
        <?php
        $current_year = $date->format("Y");
        for ($i = -1; $i <= 1; $i++) {
            echo "<option>" . $current_year + $i;
        }
        ?>
    </select>
    <button type="submit">ok</button>
    <table>
        <tr>
            <?php
            foreach ($dni as $day) {
                echo "<td>" . $day . "</td>";
            }
            ?>
        </tr>

        <?php

        ?>


    </table>
</form>