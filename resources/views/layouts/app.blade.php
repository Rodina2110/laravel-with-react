<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laravel with React</title>
    @viteReactRefresh
    @vite(['resources/js/app.jsx', "resources/css/app.css"]) <!-- Ensure the correct file extension -->
</head>
<body class="bg-[#D9ED92]">
    <div id="app">
        
    </div> <!-- React will mount here -->
    @yield('content')
</body>
</html>
