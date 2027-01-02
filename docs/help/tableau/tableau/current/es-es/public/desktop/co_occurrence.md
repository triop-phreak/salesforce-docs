---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c9461d71c514e1217719461c9a80f831eb1b8cb3a4b517564db77ce79aa5364
title: Crear una visualización de coocurrencias mediante un parámetro y un conjunto
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/co_occurrence.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/co_occurrence.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dbb4532c8a010de71b1e25d6bded4e80134af1e9dd8e963b6b38faf2f7d38fb0
description: Create a co-occurrence visualization with a parameter and a set for market basket analysis.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Crear una visualización de coocurrencias mediante un parámetro y un conjunto

En Tableau puede crear visualizaciones de coocurrencias, con las que los usuarios pueden seleccionar un valor de campo y ver con qué otros valores de campo concurre y con qué frecuencia. Una aplicación práctica de este tipo de análisis son los análisis de la cesta de la compra, que se pueden utilizar para descubrir y analizar el comportamiento de compra de los clientes. Puede utilizar este tipo de análisis para responder preguntas como estas:

- ¿Cuántas personas compraron tanto el producto A como el B?
- ¿Qué otros productos suelen comprar las personas que compraron el producto A?
- ¿A qué otras asignaturas suelen matricularse los alumnos que se matricularon en la Asignatura A?

Siga los pasos descritos en este artículo para crear una visualización de coocurrencias (en este caso, una vista de análisis de la cesta de la compra) utilizando un parámetro, campos calculados y un conjunto. A grandes rasgos, los pasos en cuestión son los siguientes:

1. Cree un parámetro que utilizará para modificar la vista de forma dinámica a partir del elemento que seleccione.
2. Cree campos calculados que utilizará para indicar los artículos que se piden cuando se pide un artículo en concreto.
3. Cree un conjunto para determinar si un pedido contiene el artículo seleccionado en el control de parámetros.
4. Genere la vista para visualizar los artículos que también se incluyen en un pedido con el artículo seleccionado.

El escenario usa la fuente de datos Muestra - Supertienda que se suministra con Tableau Desktop. Los datos se tratan en las siguientes secciones.

## Crear un parámetro

Siga estos pasos para crear un parámetro y, luego, visualice un control de parámetros que los usuarios puedan utilizar para seleccionar un valor Subcategoría.

1. Conéctese a la fuente de datos Muestra - Supertienda.
2. Haga clic con el botón derecho (Control-clic en un Mac) en el panel Datos y seleccione Crear > Parámetro.
3. En el cuadro de diálogo Crear parámetro, siga estos pasos:
    
    1. Asigne al parámetro el nombre El pedido contiene.
    2. En Tipo de datos, seleccione Cadena.
    3. En Valores permitidos, seleccione Lista.
    4. En la sección Lista de valores, haga clic en Añadir desde campo > Subcategoría.
    5. Haga clic en Aceptar.
4. En el panel Datos, haga clic con el botón derecho en el parámetro El pedido contiene y seleccione Mostrar control de parámetros.

## Crear campos calculados

Siga estos pasos para crear los campos calculados que utilizará para visualizar los artículos que se piden cuando se pide el artículo que ha seleccionado el usuario (mediante el control de parámetros).

1. Cree un campo calculado para identificar los productos que también contiene el pedido (además del que seleccione el usuario).
    
    Seleccione Análisis > Crear campo calculado para abrir el editor de cálculos. Asigne al campo calculado el nombre Entonces el pedido también contiene y escriba o pegue lo siguiente en el área de fórmulas:
    
    `IF [Sub-Category] <> [Order Contains] THEN [Sub-Category] END`
    
    Después de pegarlo, es posible que deba reemplazar `&lt;&gt;` por `<>`.
2. Cree otro campo calculado para identificar productos relacionados.
    
    Asigne al campo el nombre El producto coincide con y escriba o pegue lo siguiente en el área de fórmulas:
    
    `IF [Sub-Category] = [Order Contains] THEN 1 END`

## Crear un conjunto

1. Ahora cree un conjunto para determinar si un pedido contiene el artículo seleccionado en el control de parámetros.
2. En el panel Datos, sitúe el cursor encima de la dimensión ID de pedido, haga clic en la flecha hacia abajo situada a la derecha del campo y seleccione Crear \> Conjunto.
    
    ![Un menú desplegable muestra la opción para crear un conjunto.](/tableau/current/es-es/public/desktop/es-es/Img/cooccurrence_create_set.png)
3. En el cuadro de diálogo Crear conjunto, escriba El pedido contiene el producto seleccionado en el cuadro de texto Nombre.
4. Vaya a la pestaña Condición, seleccione Por campo y, en las listas desplegables, haga las siguientes selecciones y entradas para generar la condición:
    
    1. En la primera lista desplegable, seleccione El producto coincide con.
    2. En la segunda lista desplegable, seleccione Suma.
    3. En la siguiente lista desplegable, seleccione \>=.
    4. En el último cuadro de texto, escriba 1.
    5. Haga clic en Aceptar.
5. Haga clic en Aceptar.

## Crear la vista

Por último, genere la vista para visualizar los artículos que también se incluyen en un pedido con el artículo seleccionado.

1. Arrastre Entonces el pedido también contiene hacia Columnas.
2. Arrastre ID de pedido hacia Filas.
    
    En el cuadro de diálogo de advertencia, haga clic en Añadir todos los miembros.
3. Haga clic en el campo ID de pedido en Filas y seleccione Medida > Conteo (Definido) para cambiar la agregación.
4. Haga clic con el botón derecho (Ctrl + clic en Mac) en la barra Nulo del eje X y seleccione Excluir.
5. Arrastre el conjunto El pedido contiene el producto seleccionado hacia el estante Filtros.
6. Pulse Ctrl+W para intercambiar los campos de Filas y Columnas.

Ahora, usted o sus usuarios podrán utilizar el control de parámetros El pedido contiene para seleccionar un artículo de un pedido y ver un gráfico de barras en el que se muestren qué otros artículos se incluyen también en los pedidos que tienen el artículo seleccionado.

![Un gráfico de barras muestra el recuento distinto de ID de pedido para artículos como carpetas, sillas y mesas.](/tableau/current/es-es/public/desktop/es-es/Img/cooccurrence_result.png)