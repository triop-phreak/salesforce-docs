---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94576e0385a1d943c5f453ef9bde1e2a767b649cbfd06b26a5896449f0f55439
title: Programas de actualización de extracción
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/publish.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e56ecd8fd20af8acad049e3a5c02229243d2495e1ab578dcad8d32091511dba0
description: Understand extract refresh schedules for published extracts on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Programas de actualización de extracción

Los autores y administradores de datos de Tableau Desktop pueden crear y publicar _extracciones_.Los extractos son copias o subconjuntos de datos original.Puesto que las extracciones se importan al motor de datos, los libros de trabajo que se conectan a las extracciones generalmente son más rápidos que los que se conectan a datos en tiempo real.Los extractos también pueden aumentar la funcionalidad.

## Antes de actualizar los extractos

Cuando se realiza una actualización en extracciones creadas en Tableau 10.4 y versiones anteriores (es decir, en extracciones .tde), estas se actualizan al formato .hyper automáticamente.Aunque existen muchas ventajas al pasar a una extracción .hyper, no podrá abrirla con versiones anteriores de Tableau Desktop.Tableau 2024.2 es la última versión en la que se puede abrir cualquier contenido basado en .tde.Para obtener más información, consulte [Actualización de la extracción a formato .hyper](https://help.tableau.com/current/server-linux/es-es/extracting_upgrade.htm).

## Configuración de programas de actualización

Como administrador del servidor, puede habilitar la programación de las tareas de actualización de extractos y, más adelante, crear, cambiar y reasignar programas.Las opciones generales de programación que puede cambiar en el servidor se ofrecen como parte del proceso de publicación cuando un usuario de Tableau Desktop publica un extracto.

Las programaciones que cree tienen las opciones siguientes:

Prioridad

La prioridad determina el orden en que se ejecutan las tareas de actualización, donde 0 es la prioridad más alta y 100 la más baja.La prioridad se establece en 50 de forma predeterminada.

Modo de ejecución

El modo de ejecución indica a los procesos del componente de segundo plano de Tableau Server si deben ejecutar las actualizaciones en paralelo o en serie.Los programas que se ejecutan en paralelo usan todos los procesos del procesador en segundo plano disponibles, mientras que los programas en serie solo usan uno.Sin embargo, un programa puede contener una o varias tareas de actualización, y cada tarea solo usará un proceso del procesador en segundo plano, ya sea en el modo paralelo o en serie.Esto significa que un programa en el modo de ejecución en paralelo usará todos los procesos **disponibles** del procesador en segundo plano para ejecutar la tarea asociada en el modo en paralelo, pero cada tarea solo usará uno de estos procesos.Los programas en serie usan solo un proceso del procesador en segundo plano para ejecutar una tarea cada vez.

De forma predeterminada, el modo de ejecución se establece como paralelo para que todas las tareas de actualización finalicen lo antes posible.Puede que prefiera establecer el modo de ejecución en serie (y establecer una prioridad inferior) si tiene un programa de gran tamaño que evita que se ejecuten otros programas.

Frecuencia

Puede configurar la frecuencia como horaria, diaria, semanal o mensual.

Para obtener información, consulte [Crear o modificar un programa](https://help.tableau.com/current/server-linux/es-es/schedule_manage_create.htm).

## Actualización manual de extractos

En el entorno web de Tableau Server, tanto los administradores de servidores como los de sitios pueden ejecutar actualizaciones de extractos a petición en la página Programas:

- Seleccione el programa y haga clic en Acciones > Ejecutar ahora.

También puede actualizar extractos desde la línea de comando con el comando tabcmd `refreshextracts`.Para obtener más información, consulte [Comandos de tabcmd](https://help.tableau.com/current/server-linux/es-es/tabcmd_cmd.htm).

## Actualizar extracciones de Tableau Desktop

Los usuarios de Tableau Desktop pueden actualizar las extracciones que publiquen y de las que sean propietarios.Pueden hacerlo de las siguientes maneras:

- En el momento de la publicación: cuando un autor publica un libro de trabajo o una fuente de datos que usan un extracto, dicho autor puede añadirlos al programa de actualización del servidor.La actualización puede ser completa o incremental.
    
    Las actualizaciones en incrementos hacen referencia a una columna del extracto que tiene un tipo de datos de fecha, fecha/hora o entero; como un sello de tiempo.Tableau utiliza esta columna para identificar nuevas filas que deben añadirse al extracto.Para obtener más información, consulte [Actualización de extractos](https://help.tableau.com/current/pro/desktop/es-es/help.htm#extracting_refresh.htm) y [Programar actualizaciones de extractos al publicar un libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/help.htm#publish_workbooks_schedules.htm) en la Ayuda de Tableau.
- **Interfaz de usuario:** En Tableau Desktop, puede usar las opciones Actualizar desde fuente, Agregar datos desde archivo y Agregar datos desde fuente de datos para cargar una adición o actualizar un extracto en Tableau Server.Puede que a los usuarios les interese hacer esto si Tableau Server no dispone de credenciales suficientes como para acceder a los datos subyacentes.Para obtener más información, consulte [Actualización de extractos en Tableau Server](https://help.tableau.com/current/pro/desktop/es-es/help.htm#extracting_push.htm) en la ayuda de Tableau.
- **Utilidad de línea de comando de extracción de datos:** La utilidad de línea de comando de extracto de datos se instala con Tableau Desktop.Puede usarla para anexarla a un extracto publicado o actualizarlo..Para obtener más información, consulte [Utilidad de línea de comando de Extracción de datos de Tableau Data Extract](https://help.tableau.com/current/pro/desktop/es-es/help.htm#extracting_TDE.htm) en la ayuda de Tableau.

## Otros artículos de esta sección