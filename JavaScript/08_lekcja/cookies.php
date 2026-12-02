<?php 
    setcookie("id","a3fWa", secure: true, httponly: true, path: "/")
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cookies cw. 8</title>
</head>
<body>
    <?php 
        echo "PHP widzi id: $_COOKIE[id]";
    ?>
    
    <script>
    const p = document.createElement("p");
    p.textContent = "JavaScript widzi id: " + (document.cookie.includes("id=") == true ? "tak" : "nie");
    document.body.append(p);
    </script>
</body>
</html>