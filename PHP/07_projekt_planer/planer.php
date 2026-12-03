<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Projekt PLANER</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

    <?php
    // include 'connection.php';
    // $conn = mysqli_connect($address, $user, $pass, $db);
    $locale = 'en_US';
    $timezone = 'Europe/Warsaw';
    $date = new DateTime();
    $date->setTimestamp(time());

    $locale_formatter = new IntlDateFormatter(
        $locale,
        IntlDateFormatter::LONG,
        IntlDateFormatter::NONE,
        $timezone,
    );
    ?>
    <form>
        <select name="month">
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
            echo "<option>" . $current_year - 1;
            echo "<option>" . $current_year;
            echo "<option>" . $current_year + 1;
            ?>
        </select>
        <table>
            <php>

            </php>
        </table>
    </form>
</body>

</html>