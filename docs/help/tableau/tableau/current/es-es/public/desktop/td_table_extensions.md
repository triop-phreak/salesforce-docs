---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fe9c1d152db7c8203be72271623a7de1cc2db5eaac98fed46c4644cfd7b029b
title: Extensiones de tabla
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/td_table_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/td_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aecd80ebcf8b8ab99d2781281ddbe6c9b735ebcc0c38239f449038d489c0f294
description: Create table extensions with analytics extension scripts in Tableau Desktop.
---
[Saltar al contenido principal](#main-content)

# Extensiones de tabla

Las extensiones de tabla le permiten crear tablas de datos con un script de extensiones de análisis.Puede escribir un script TabPy o Rserve personalizado y, opcionalmente, agregar una o más tablas de entrada.

**Nota:** Una extensión de tabla se actualiza cada vez que abre un libro de trabajo o actualiza una fuente de datos.

### Ventajas

Las extensiones de tabla tienen los siguientes beneficios tanto para usuarios nuevos como experimentados.

- Integre fácilmente scripts o funciones avanzadas en Tableau
- Arrastre fácilmente los datos de las conexiones de datos de Tableau como entrada a los scripts
- El editor de código bajo facilita la adición de código a las fuentes de datos
- Se integra con [Guía de datos](https://help.tableau.com/current/server/es-es/data_guide.htm) y [Explique los datos](https://help.tableau.com/current/server/es-es/explain_data_basics.htm)
- Se integra con TabPy, Rserve y otras extensiones de análisis
- Los resultados se pueden utilizar para construir dashboards o visualizaciones

## Requisitos previos

Antes de poder usar extensiones de tabla, debe completar la siguiente lista.

- Abra una fuente de datos en Tableau Desktop o Creación web.
- Configurar una extensión de análisis
    - Para ver los pasos para configurar las conexiones de las extensiones de análisis, consulte [Pasar expresiones con extensiones de análisis](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm).

## Crear una extensión de tablas

Para crear una extensión de tabla, complete los siguientes pasos.

1. Abra un libro de trabajo.
2. Abra una fuente de datos o cree una.
3. En **Conexiones**, seleccione **Nueva extensión de tabla**.
4. Arrastre la hoja al modelo de datos.
5. _(Opcional)_ Arrastre las tablas desde la conexión de datos al panel de extensión de la tabla para utilizarlas como entrada en su script o función de extensiones de análisis.
    
    De forma predeterminada, los datos de Tableau se transfieren a la extensión de análisis y se definen como `variable _arg1`, una estructura similar a un diccionario como:`{‘column_name’: [1,2,3], ‘column_name_2’: [3,4,5]`
    
    - **Datos de entrada de Python:** Los datos de entrada se pueden convertir en un marco de datos de pandas usando lo siguiente: `import pandas as pddf = (pd.DataFrame(_arg1))`
    - **Datos de entrada de Rserve:** los datos de entrada se definen como `variable.arg1` y el tipo de datos es una lista de listas con nombre.
    - **Datos de entrada de SQL personalizado:** Para las fuentes de datos relacionales admitidas, puede usar SQL personalizado como entrada en una extensión de tabla.Cuando se utilizan parámetros en la consulta SQL personalizada, cambiar el parámetro hace que la consulta se vuelva a ejecutar y el script se vuelva a calcular.Esto crea una ruta para actualizar dinámicamente los parámetros en un dashboard y filtrar o pasar valores al script de extensión de la tabla.
        
        Nota: Si se usa un parámetro en una extensión de tabla, ese parámetro no se puede eliminar hasta que se elimine de la extensión.Eliminar un parámetro llamado en la extensión de la tabla puede provocar un error fatal.
        
        ![fuentes de datos relacionales](/tableau/current/es-es/public/desktop/es-es/Img/table_ext_1.PNG)

1. En **Script**, escriba su script o llamada de función.El script debe devolver un diccionario o una lista de listas, como un objeto JSON.Un script para RServe debe devolver un marco de datos o una lista de listas con nombre.Un script para Python debe devolver un diccionario.
    - **Ejemplo de Python:** Use el siguiente comando de devolución explícito: `return df.to_dict(orient='list')`
    
    **Nota:** Las extensiones de tabla no admiten llamar directamente a los extremos de TabPy si TABPY\_EVALUATE\_ENABLE está deshabilitado en TabPy.
2. Seleccione **Aplicar** para ejecutar el script.
    
    ![cuadro de diálogo de script](/tableau/current/es-es/public/desktop/es-es/Img/table_ext_2.PNG)
3. _(Opcional)_ Si está relacionando la extensión de la tabla con otra tabla en el modelo de datos, defina la relación entre al menos un campo en cada tabla.
4. En la cuadrícula de datos de **Salida****Tabla**, seleccione **Actualizar ahora**. Los resultados aparecen en la pestaña Tabla de salida.
    
    ![tabla de resultados de salida](/tableau/current/es-es/public/desktop/es-es/Img/table_ext_3.PNG)

**Nota:** Si no define una relación con una tabla en el modelo de datos, la pestaña Tabla de entrada está vacía y mostrará el mensaje "Vista previa de datos no disponible".

1. _(Opcional)_ En el campo **Nombre**, escriba un nombre único para la nueva extensión de tabla.
2. Vaya a la pestaña **Hoja** para comenzar a explorar y visualizar los datos.
3. Publique el libro de trabajo para compartirlo.El destino de publicación debe tener una extensión de análisis del tipo apropiado habilitada y configurada.

> [!TIP]
> 
> **Consejo para solucionar problemas**: Si la extensión de su tabla tiene un error, primero asegúrese de que todo el código y el formato sean correctos.Luego intente usar el botón circular Actualizar fuente de datos en la barra de herramientas o haga clic en Aplicar nuevamente.

### **Comparar tipos de extensiones**

Si bien algunos de estos productos no están relacionados, las extensiones de tabla y las extensiones de análisis comparten algunas funcionalidades.La funcionalidad de extensiones de tabla se basa en una conexión con extensiones de análisis para funcionar.Analicemos cada característica.

#### Extensiones de dashboard

[Extensiones de dashboard](https://help.tableau.com/current/pro/desktop/es-es/dashboard_extensions.htm) permiten que se agreguen aplicaciones web personalizadas a los dashboards mediante el SDK de la extensión de dashboard.

#### Extensiones de tabla

Las extensiones de tabla le permiten crear una tabla en una fuente de datos que puede enviar datos y un script a su extensión de análisis y devolver una tabla completa como resultado.Los resultados devueltos se muestran como una tabla en el modelo de datos y como medidas y dimensiones en el libro de trabajo.

#### Extensiones de análisis

La función de [extensiones de análisis](https://www.tableau.com/es-es/developer/learning/getting-started-analytics-extensions-api) le permite ampliar los cálculos de Tableau con lenguajes de programación como Python, herramientas externas y plataformas externas.

Después de crear una conexión a una extensión de análisis, puede comunicarse con su servidor externo a través de campos calculados llamados `SCRIPT_X` o `MODEL_EXTERNAL_X`, donde `X` es el tipo de datos de los valores de retorno esperados.Para obtener más información, consulte [Pasar expresiones con extensiones de análisis](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm).