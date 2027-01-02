---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5531be2416e22ce437ed864702ae22dbd4aded8fcf16c3d0396fe7141d10ad4f
title: Dar formato a objetos de dashboard
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/Formatting_Dashboard_Objects.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/Formatting_Dashboard_Objects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fc79d51f8f13cf6e284418c4abbc241836eacdba82124182ec25190ebab59e2
description: Format dashboard objects with padding, borders, background shading, and rounded corners.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Dar formato a objetos de dashboard

Puede dar formato a los objetos de dashboard para crear un aspecto moderno y pulido para sus dashboards.Use el relleno para añadir espacios en blanco dentro y alrededor de los objetos de dashboard.Use bordes y sombreados de fondo para distinguir y agrupar elementos relacionados, lo que facilita la navegación por el dashboard.A partir de la versión de Tableau 2026.1, puede usar la configuración de radio de vértice para aplicar esquinas redondeadas a elementos individuales como hojas de trabajo, cuadros de texto e imágenes.

![Un objeto de dashboard con esquinas redondeadas aplicadas.A: Radio de la esquina superior izquierda y superior derecha establecido en 12 y radio inferior izquierdo e inferior derecho establecido en 0.B: Todas las esquinas iguales y establecidas en 12.C: Todas las esquinas iguales y ajustadas a 300.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_roundedcorners.png)  
Un objeto de dashboard con esquinas redondeadas aplicadas.  
**A:** Radio de la esquina superior izquierda y superior derecha establecido en 12 y radio inferior izquierdo e inferior derecho establecido en 0.**B**: Todas las esquinas iguales y establecidas en 12.**C**: Todas las esquinas iguales y ajustadas a 300.

![Relleno, bordes y colores de fondo alrededor de los contenedores del dashboard.](/tableau/current/es-es/public/desktop/es-es/Img/dashboard_spacing_concepts.png)  
Un objeto de dashboard borde y relleno.  
**A**: relleno exterior, **B**: borde azul y **C**: relleno interior con fondo azul claro (sombreado) aplicado.  

## Redondear las esquinas de un elemento de dashboard

1. Abra un dashboard en Tableau.Si utiliza Tableau Desktop, asegúrese de usar la versión 2026.1 de Tableau o posterior.
2. Seleccione el objeto de dashboard al que quiera dar formato.
3. En el panel Disposición, localice la configuración de Radio de esquina.

Expanda el menú desplegable y escriba un valor para el radio de la esquina o use las flechas para aumentar o disminuir los valores.

- Para asignar el mismo redondeo a todas las esquinas, seleccione Todas las esquinas iguales.
- Para especificar valores diferentes para cada esquina, anule la selección de Todas las esquinas iguales e introduzca valores individuales para las esquinas superior izquierda, superior derecha, inferior izquierda e inferior derecha.  
      
    ![El menú desplegable Radio de esquina con opciones para editar valores para arriba a la izquierda, arriba a la derecha, abajo a la izquierda, abajo a la derecha o mantener todas las esquinas iguales.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_cornerradiusmenu.png)
    
    Tableau recorta el contenido del objeto para que permanezca dentro de las esquinas redondeadas, lo que garantiza una apariencia limpia.

### Consejos de diseño para esquinas redondeadas

- **Hágalo fácil**: Para la mayoría de dashboards, un radio de esquina coherente y moderado en todos los objetos parece mejor.
- **Revise sus contenedores**: Los elementos dentro de contenedores verticales u horizontales no cortarán las esquinas redondeadas del contenedor.Aplique el redondeo directamente a los elementos individuales dentro del contenedor.
- **Añada relleno interior al contenido recortado**: Si las esquinas redondeadas provocan que se recorte demasiado contenido, puede añadir relleno interior para restaurar algo de espacio.
- **Priorice el estilo en el nivel del dashboard:** Utilice el menú de formato del dashboard en lugar del estilo de nivel de objeto.Esto garantiza un aspecto más limpio y unificado en todo el diseño.
- **Verifique sus exportaciones**: Cuando exporta su dashboard a un PDF o imagen, y asegúrese de que las esquinas redondeadas coinciden con lo que ve en el navegador o en su escritorio.

## Añadir relleno a un elemento del dashboard

El relleno exterior crea espacio entre los objetos del dashboard para ayudar a separar visualmente las visualizaciones y reducir el desorden del dashboard.

El relleno interior crea un espacio entre el borde del contenedor y la visualización.Esto ayuda a garantizar que las marcas no se corten ni se oscurezcan por el borde.

1. Abra un dashboard en Tableau.
2. Seleccione el objeto de dashboard que quiera modificar.
3. En el panel Disposición, localice los ajustes de Relleno exterior y Relleno interior.
4. Introduzca un valor para el relleno o utilice las flechas para aumentar o disminuir los valores.

- Para dar a todos los lados el mismo relleno, expanda el menú desplegable y seleccione Todos los lados iguales.
- Para especificar valores diferentes para cada lado, anule la selección de Todos los lados iguales e introduzca valores individuales para los lados superior, inferior, izquierdo y derecho.  
    ![Un menú de relleno exterior con una casilla de verificación Todos los lados iguales y campos de entrada numéricos para relleno superior, inferior, izquierdo y derecho.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_paddingsettings.png)

### Consejos de diseño para espaciar los elementos del dashboard

- **Personalice el relleno lateral para aumentar la precisión:** deseleccione Todos los lados iguales para ajustar el relleno de un solo lado, lo que le permite alinear objetos con una precisión de píxeles perfecta.
- **Elimine los huecos para crear diseños sin problemas**: establezca el relleno exterior en cero para los elementos adyacentes a fin de crear un aspecto unificado y continuo entre los elementos de la disposición.

![](/tableau/current/es-es/public/desktop/es-es/Img/formatting_innerpadding0.png)  
Relleno interior establecido en 0.  

![Objeto de dashboard con relleno interior configurado en 50.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_innerpadding20_299x390.png)  
Relleno interior establecido en 50.

![Objetos de dashboard, uno al lado del otro, con el relleno exterior establecido en 0.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_outerpadding0.png)  
Relleno exterior con todos los lados para ambos objetos de dashboard establecidos en 0.

![Relleno exterior con todos los lados para ambos objetos de dashboard establecidos en 20.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_outerpadding20_-_Copy.png)  
Relleno exterior con todos los lados para ambos objetos de dashboard establecidos en 20.

## Añadir bordes y sombreado de fondo a un elemento de dashboard

Mientras que el relleno ayuda a espaciar de forma precisa los elementos en el dashboard, los colores de fondo y los bordes le permiten destacarlos visualmente.

**Nota:** Si no puede cambiar el borde o el color de fondo de un elemento del dashboard en concreto, cambie su [formato en el nivel de la hoja de trabajo](https://help.tableau.com/v0.0/pro/desktop/es-es/formatting_worksheet.htm).

1. Abra un dashboard en Tableau.
2. Seleccione el objeto de dashboard que quiera modificar.
3. En el panel Disposición, localice los ajustes de Borde y Fondo.
    
    - Seleccione el estilo, el grosor y el color de borde deseados.
    - Seleccione el color de fondo y la opacidad deseados.
    
    ![Opción de formato de diseño de dashboard para borde y fondo.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_dashboard_border_background.png)
    
    Para obtener más información sobre cómo ajustar el tamaño de los objetos de dashboard y crear un dashboard pulido y profesional, consulte [Cambiar el tamaño y la disposición del dashboard.](https://help.tableau.com/v0.0/pro/desktop/es-es/dashboards_organize_floatingandtiled.htm)