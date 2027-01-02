---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ffb534ab9106b657960ef716589bc118bbab72fc27165c8935b8112423f10da5
title: Agregue más datos a su historia con datos de Tableau
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/public/desktop/data_stories_more_data.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/es-es/data_stories_more_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af5a9e4e74d9748bc0c7b0378fb94c041c14507ca07d9695eed83a233339a02f
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Agregue más datos a su historia con datos de Tableau

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Historias con datos actualmente admite historias con dos dimensiones y una medida, o una dimensión y hasta 10 medidas. Si desea escribir sobre datos que no necesita mostrar en su dashboard, use una hoja oculta para simplificar su dashboard. Si desea agregar más de dos dimensiones a su historia, concatene las dimensiones o cree varias Historias con datos y apílelas.  
  

## Usar una hoja oculta

Si tiene datos que desea incluir en una historia con datos de Tableau y no necesita mostrar todos los datos que impulsaron la información, puede usar una hoja oculta para incorporar medidas y dimensiones adicionales a su historia sin saturar el dashboard.  
  

1. Arrastre el objeto historia con datos a su dashboard para ver sobre qué hojas de trabajo puede escribir en el cuadro de diálogo historia con datos. En este ejemplo, hay dos hojas de trabajo disponibles para escribir.  
      
    ![Cuadro de diálogo historia con datos que muestra dos hojas disponibles: Turismo por país/región y Turismo a lo largo del tiempo.](/tableau/next/es-es/public/desktop/es-es/Img/data_story_configure_view.png)

1. Introduzca otra fuente de datos, como "Población", navegando al menú de la izquierda, seleccionando Flotante y arrastrando esa hoja a su dashboard.  
      
    ![Cuadro de diálogo historia con datos que muestra tres hojas disponibles: Población, Turismo por país/región y Turismo a lo largo del tiempo.](/tableau/next/es-es/public/desktop/es-es/Img/data_stories_hidden_3.png)

El cuadro de diálogo Historia con datos se actualiza con la nueva fuente de datos disponible.  

1. Haga clic en Diseño y ajuste el tamaño a 1 x 1 para ocultar la hoja pero mantenga los datos subyacentes en su historia.  
      
    ![El panel Dashboard con Flotante seleccionado.](/tableau/next/es-es/public/desktop/es-es/Img/data_stories_hidden_1.1.png)

Ahora puedes configurar tus historias usando esta hoja oculta.  

**Nota:** Es posible que deba anular la selección de elementos de leyenda adicionales para mantener la hoja oculta.  

## Concatenar dimensiones

Si sus datos contienen tres dimensiones y una medida y es una historia discreta, puede concatenar (enlazar) dos de esas dimensiones creando un campo calculado.  
  

1. Desde la hoja de trabajo que desea usar en su historia, haga clic en Análisis y seleccione Crear campo calculado.
2. Asigne un nombre al campo calculado y use la siguiente fórmula para crear su cálculo, usando el signo + para unir las dimensiones.  
    \[Dimensión 1\] + \[Dimensión 2\]  
      
    ![Un cuadro de cálculo que dice "\[Población 0-14\]+\[Población 15-64\]"](Img/data_stories_concatenate.png)

> [!TIP]
> 
> **Sugerencia:** Arrastre sus dimensiones al cuadro Campo calculado y colóquelas en la fórmula.  

1. Haga clic en Aceptar.
2. Arrastre su nuevo campo calculado al panel de detalles para que sea accesible en su historia con datos.

## Apilar varias historias con datos

Escriba sobre más medidas y dimensiones creando varias historias con datos y apilándolas vertical u horizontalmente en su dashboard.  

Por ejemplo, si quisiera crear una historia sobre los ingresos reales frente a los ingresos de referencia, podría crear dos historias diferentes, una con los ingresos reales y el primer punto de referencia, y otra con los ingresos reales y el segundo punto de referencia, y compararlas.