---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e36f82c504ed86c9a3220b2660946054ac7512a6be3d83e2994366913e3ea89a
title: Visualizar la Ley de Benford
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/benford.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/benford.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a360236b5def97224eff85df7f45b03bb447f6ceedc7609e37a4f326c10462f8
description: Visualize Benford's Law in Tableau using calculated fields to detect anomalies in leading digits.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Visualizar la Ley de Benford

La ley de Benford es una ley matemática que afirma que el primer dígito de muchas fuentes de datos de la vida real se distribuye de un modo muy específico. En concreto, el número 1 aparece en la primera posición cerca de un 30 % de las veces y, según crecen los números, es más improbable que aparezcan (el número 9 aparece menos del 5 % de las veces). Cuando los estafadores crean datos, a veces no saben crear datos falsos que se ajusten a la ley de Benford; en algunos casos, esto permite detectar datos falsos o, al menos, dudar de su veracidad.

En este artículo se describe cómo aplicar la ley de Benford a datos de ventas utilizando la fuente de datos Muestra - Supertienda, suministrada con Tableau Desktop.

Para este proceso deberá hacer lo siguiente:

1. Crear campos calculados para utilizarlos en la vista.
2. Configurar la vista.

En las siguientes secciones se desglosan estos procedimientos en instrucciones específicas.

## Crear campos calculados para utilizarlos en la vista

1. En el menú Análisis, seleccione Crear campo calculado para abrir el editor de cálculo. Asigne al cálculo el nombre Primer entero y escriba o pegue lo siguiente en la sección de fórmulas:
    
    `LEFT(STR([Sales]),1)`
2. Cree un segundo campo calculado con el nombre Ley de Benford. Escriba o pegue lo siguiente en la sección de fórmulas:
    
    `LOG(INT([Leftmost Integer])+1)-LOG(INT([Leftmost Integer]))`

## Configurar la vista

1. En el panel Datos, arrastre Entero más a la izquierda a Columnas y, a continuación, arrastre Orders(Count) a Filas.
2. Haga clic en CNT(Orders) en Filas y seleccione Cálculo de tabla rápido > Porcentaje del total.
    
    En la vista ahora se muestra la distribución de los primeros dígitos, mientras que el tamaño de las barras (decreciente de izquierda a derecha) sugiere que, en este caso, los datos se ajustan a la ley de Benford. Pero podemos hacer más cosas para encuadrar los datos añadiendo distribuciones de referencia.
3. En el panel Datos, arrastre Benfords Law a Detalles en la tarjeta Marcas. Haga clic en Benfords Law en la tarjeta Marcas y seleccione Medida > Mínima.
4. Vaya del panel Datos al panel Análisis y arrastre Banda de distribución a la vista. Suéltelo en Celda.
    
    ![Un dashboard que muestra el campo banda de distribución personalizada arrastrada a la vista con una flecha que apunta a la opción para agregar una banda de distribución celular.](/tableau/current/es-es/public/desktop/es-es/Img/benford1.png)
    
    Nota: Las bandas de distribución son compatibles con las plataformas web a partir de la versión 10.2 de Tableau.
5. En el cuadro de diálogo Editar línea de referencia, banda o cuadro, haga lo siguiente:
    
    1. Haga clic en el campo Valor para ver un conjunto adicional de opciones:
        
        ![El cuadro de diálogo Editar línea de referencia, banda o cuadro muestra configuraciones para los cálculos de línea de referencia y banda, con las opciones de valor de cálculo para porcentajes resaltadas.](/tableau/current/es-es/public/desktop/es-es/Img/benford2.png)
    2. En el área Porcentajes, escriba `80,100,120`.
        
        Aquí se especifica que las bandas oscilarán entre el 80 y el 100 % y entre el 100 y el 120 %. Luego especificará a qué valor hacen referencia los porcentajes.
    3. En el campo Porcentaje de, seleccione MIN(Ley de Benford).
        
        En el campo Valor ahora debería aparecer `80%,100%,120% of Average Min. Benfords Law`.
    
    En el resto de los pasos se configura la apariencia de las bandas de referencia:
    
    1. Establezca Etiqueta en Ninguno.
    2. Establezca Línea en la línea más delgada que haya disponible.
    3. Seleccione Relleno inferior.
    4. En Relleno, seleccione Semáforo.
    5. Haga clic en Aceptar para cerrar el cuadro de diálogo Editar línea de referencia, banda o cuadro.
6. Haga clic en el botón de la barra de herramientas para mostrar las etiquetas de marca: ![Icono Agregar etiqueta en la tarjeta Marcas.](/tableau/current/es-es/public/desktop/es-es/Img/marklabels.png)

La vista acabada debería tener este aspecto:

![Un gráfico de barras muestra la frecuencia de los números enteros más a la izquierda.](/tableau/current/es-es/public/desktop/es-es/Img/benford3.png)

Aunque la fuente de datos Superstore contiene datos de demostración, es realista, puesto que se ajusta a la ley de Benford. Las barras azules que indican los porcentajes reales de los dígitos iniciales se alinean muy bien con el valor 100 % (es decir, la línea que separa la zona verde de la zona amarilla en las bandas de distribución) que muestra los valores de Benford previstos en la vista.