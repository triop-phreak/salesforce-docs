---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 383cb27e5cd27b2ca71939546d811a7e771ef678b2e43e81e32ea4049b13439d
title: Crear un registro del rendimiento
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ef2bf4a5dbaf7e5981a4e712f431615ef8ae9e08d1abaf04e5e681ddf738445
description: Enable and create a performance recording for a view on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Crear un registro del rendimiento

Con la función Registro de rendimiento en Tableau se registra la información de rendimiento de eventos clave a medida que interactúa con un libro de trabajo. Luego puede ver las métricas de rendimiento en un libro de trabajo que Tableau crea para analizar y solucionar distintos eventos conocidos por afectar el rendimiento:

- Ejecución de consultas
- Consulta de compilación
- Geocodificación
- Conexiones a fuentes de datos
- Cálculos de trazados
- Generación de extractos
- Combinación de datos
- Renderización de servidores (solo Tableau Server)

Tableau Support puede pedirle que cree un libro de trabajo de rendimiento, ya que le facilita el diagnóstico de problemas de rendimiento.

¿Busca Tableau Server en Windows? Consulte [Crear un registro del rendimiento](https://help.tableau.com/current/server/es-es/perf_record_create_server.htm "Abre el tema en una nueva pestaña del navegador").

## Habilitar el registro del rendimiento para un sitio

De manera predeterminada, el registro del rendimiento no se habilita en los sitios. Un administrador del servidor puede habilitar el registro del rendimiento de forma individual en cada sitio.

1. Navegue hasta el sitio donde desee habilitar el registro del rendimiento.
2. Seleccione Configuración:
    
    ![Página de métricas de rendimiento del libro de trabajo.](/tableau/current/es-es/server-linux/es-es/Img/server-workbook-perf-metrics-settings.png)
3. En Métricas de rendimiento de libro de trabajo, seleccione Registrar métricas de rendimiento de libro de trabajo.
4. Seleccione Guardar.

## Iniciar un registro del rendimiento para una vista

1. Abra la vista cuyo rendimiento desee registrar.
    
    Al abrir una vista, Tableau Server anexará “:iid=<_n_\>" después de la URL. Este es un identificador de sesión. Por ejemplo:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. Escriba `:record_performance=yes&` al final de la URL de la vista, justo antes del identificador de sesión. Por ejemplo:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. Seleccione el botón **Actualizar** de la barra de herramientas.
4. Cargue la vista.

## Ver un registro del rendimiento

Mientras se realiza un registro del rendimiento, aparece un nuevo icono en la barra de menú:

![](/tableau/current/es-es/server-linux/es-es/Img/server_perf_recording.png)

Use esto para ver una grabación de rendimiento:

1. Haga clic en el botón Ver datos de registro del rendimiento para abrir un libro de trabajo de rendimiento. Se trata de una instantánea de datos de rendimiento actualizados hasta el último minuto. Puede guardar más instantáneas mientras trabaje con la vista, ya que los datos de rendimiento son acumulativos.
2. Para detener el registro, visite otra página o elimine `:record_performance=yes` de la URL.

## Uso de una grabación del rendimiento

Para obtener información sobre cómo interpretar un registro del rendimiento, consulte [Interpretar un registro del rendimiento](https://help.tableau.com/current/server-linux/es-es/perf_record_interpret_server.htm).