---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f9809dad7452992fe84558b0deb681f78a0d8b11dda28be0641922912cbe3d4
title: Solucionar problemas de instalación de Tableau Desktop o Tableau Prep Builder
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/desktopdeploy/desktop_deploy_troubleshoot.md
canonical_url: https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e88db90c57f83c96f1a3c79cb5a11b18ca509c8cc929bcfe6b6f776052272ae0
description: Troubleshoot Tableau Desktop and Prep Builder installation issues like internet and memory errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de instalación de Tableau Desktop o Tableau Prep Builder

Al instalar Tableau Desktop o Tableau Prep Builder, es posible que la instalación no siempre se complete exactamente según lo previsto. En este artículo encontrará información sobre cómo solucionar problemas que pueda experimentar y sugerencias para solucionarlos.

## Buscar en la base de conocimientos de soporte

Para ayudarlo a encontrar la respuesta a sus preguntas rápidamente, puede buscar en la base de conocimientos de Tableau. La base de conocimientos contiene técnicas de solución de problemas que puede utilizar para solucionar problemas, describe problemas conocidos que se han resuelto y proporciona respuestas a las preguntas más frecuentes.

1. Para buscar artículos de resolución de problemas, vaya a la [Base de conocimientos](https://www.tableau.com/es-es/support/knowledgebase).
2. Escriba una descripción.
3. En la página Soporte, elija Base de conocimientos en la pestaña Fuente.

![Un formulario con campos para filtrar resultados por producto, versión, fuente y tema.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_kb_choose.png)

## Reparar una instalación (solo Windows)

Una reparación de una instalación es el proceso de instalar una nueva compilación de la misma versión sobre la instalación existente. La reparación de una instalación mantiene el software en un estado de funcionamiento al sobrescribir los archivos modificados y reinstalar los archivos que faltan.

Para ejecutar una reparación de una instalación:

1. Vaya a Panel de control > Programas > Programas y funcionalidades.
2. Seleccione el programa de Tableau en la lista.
3. Haga clic con el botón derecho en Desinstalar/Cambiar.
4. En la ventana Modificar configuración que aparece, haga clic en Reparar y permita que finalice el proceso de reparación.

## Crear un registro de instalación

Si está trabajando con el soporte de Tableau, es posible que soliciten archivos de registro de su instalación. Tableau Desktop o Tableau Prep Builder puede conservar un registro del proceso de instalación. El registro está activado de manera predeterminada en el instalador de Tableau (tanto para Windows como para Mac). De manera predeterminada, los archivos de registro se almacenan en la carpeta temporal del usuario (la ubicación especificada en la variable de entorno `%temp%`) para Windows y en `/private/var/log` para Mac. Se recomienda guardar los archivos de registro del proceso de instalación para obtener ayuda en caso de que necesite solucionar un problema. En ese caso, puede revisar el archivo de registro y buscar entradas que contengan `Error` o `Fail` para ayudarle a identificar el problema.

**Nota:** Al iniciar sesión en el nivel `DEBUG`, la información completa del entorno se recopila cuando se inicia Tableau. Esto significa que si tiene información confidencial en una variable de entorno, puede incluirse en un registro. Iniciar sesión en el valor predeterminado `INFO` solo recopila información sobre el entorno seguro.

Si desea cambiar la ubicación o el nombre de los archivos de registro (o bien si no sabe seguro si el registro está habilitado), lleve a cabo los siguientes pasos. El registro debe estar activado antes de iniciar la instalación.

1. Descargue el instalador (archivo `.exe`).
2. Abra una ventana de comandos como administrador.
3. Vaya al directorio en el que ha descargado el archivo del instalador.
4. Ejecute el comando siguiente:
    
    `_<installer>_ /log "_<log_file_path_and_name>_"`
    
    Reemplace `_installer_` por el nombre del archivo del instalador de Tableau y reemplace `_log_file_path_and_name_` por la ruta de acceso y el nombre del archivo donde desea que se guarde el archivo de registro de la instalación.
    
    Por ejemplo:
    
    `tableauDesktop-64bit-2021-3-1.exe /log "C:\Users\henryw\Desktop\install.txt"`.

## Solucionar errores de Internet

Tableau Desktop y Tableau Prep Builder necesitan unas opciones de configuración específicas del firewall y del proxy para cargar vistas de mapa, cargar páginas web y procesar solicitudes de licencia. Si se encuentra con uno de los errores siguientes, el administrador de la red de la organización necesitará realizar cambios en las opciones de configuración del firewall y el proxy web de la red.

- El proceso de licencias solicita la activación sin conexión.
- Las vistas de mapa se muestran en blanco en Tableau Desktop.
- No se cargan las páginas Web en los dashboards.
- No se puede cargar el mapa en línea.

Para obtener información sobre cómo configurar el acceso a Internet para Tableau Desktop, consulte [Puertos, proxies y direcciones requeridos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_proxy.htm).[Puertos, proxies y direcciones requeridos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_proxy.htm)

## Solucionar errores de memoria

Si Tableau no tiene memoria suficiente en el equipo, se mostrará un error de memoria insuficiente. Los factores siguientes pueden afectar a la memoria al usar Tableau Desktop o Tableau Prep Builder.

- La versión de Tableau Desktop.
    
    - Si instala Tableau Desktop de 64 bits en un sistema operativo Windows de 64 bits, Tableau puede acceder a 8 TB de la memoria del sistema.
- El tamaño y el tipo de los datos que esté analizando. Por ejemplo, se puede agotar rápidamente la memoria si se usa una tabulación cruzada de gran tamaño con un gran número de columnas y millones de filas de valores, o una vista donde se muestran muchas marcas.
- Otras aplicaciones que se ejecutan en el equipo.
- El sistema operativo del equipo.

### Posibles soluciones

Para solucionar los problemas de memoria insuficiente, actualice el sistema operativo o la versión de Tableau a un equipo de 64 bits. Esto le permitirá a Tableau obtener acceso a una mayor cantidad de memoria del sistema.

También puede revisar los datos en los libros de trabajo y revisar cómo agrega esos datos al mostrarlos en vistas. En lugar de mostrar un gran número de filas de valores, lo que puede obligar a realizar una gran cantidad de desplazamientos para revisar los datos, puede mostrar datos de resumen. Tableau Desktop es más eficaz y usa menos memoria cuando los datos de la vista presentan datos más amplios y, en su lugar, permite a los usuarios explorar en profundidad en áreas específicas para ver los detalles.

Para obtener más información sobre cómo optimizar el rendimiento del libro de trabajo, consulte [Optimizar el rendimiento de los libros de trabajo](https://help.tableau.com/current/pro/desktop/es-es/help.htm#performance_tips.htm) en la Ayuda de Tableau.

## Solucionar problemas de instalación de Tableau Desktop Free Edition

Si instala Tableau Desktop en un equipo que anteriormente tenía instalada una versión de Tableau Desktop con licencia y que utiliza la administración de licencias basada en inicio de sesión (LBLM), es posible que no vea la opción “Usar Tableau gratis” después de la instalación. Si este es el caso, puede deshabilitar la LBLM en el equipo y debería aparecer la opción.

## Solucionar problemas al abrir o guardar archivos en un equipo Dell (solo Tableau Desktop)

Si ha instalado Tableau Desktop en un equipo Dell que tiene instalada una versión antigua de la aplicación Dell Backup and Recovery (DBAR), Tableau podría cerrarse de manera inesperada al intentar abrir o guardar un libro de trabajo o al intentar acceder a una fuente de datos. Esto se debe a que el software Dell Backup and Recovery interfiere en las operaciones de abrir y guardar de la versión de 64 bits de Tableau Desktop. Para obtener información sobre cómo solucionar este error, consulte el artículo [Error "Tableau has stopped working" (Tableau ha dejado de funcionar) al abrir o guardar un archivo en un equipo Dell](http://kb.tableau.com/articles/issue/error-tableau-has-stopped-working-opening-or-saving-file-on-a-dell?lang=es-es) en la base de conocimiento de Tableau.

## Solucionar problemas con actualizaciones de mantenimiento (solo Tableau Desktop)

Tableau proporciona actualizaciones de mantenimiento a intervalos regulares para todas las versiones admitidas actualmente de Tableau Desktop. En la tabla siguiente se muestran los motivos por los que las actualizaciones de mantenimiento no se pueden instalar en una versión específica de Tableau Desktop.

<table class="simple-table"><tbody><tr><th>Motivo</th><th>Descripción</th><th>Solución</th></tr><tr><td>Es posible que el mantenimiento del producto haya expirado.</td><td>Puede adquirir servicios de asistencia técnica y mantenimiento para tener acceso continuado a actualizaciones de productos, soporte técnico, etc., pero deberá renovar este servicio.</td><td>Para obtener más información sobre cómo renovar el mantenimiento del producto, consulte <a href="https://www.tableau.com/es-es/support/product-renewal-faqs" target="_blank">Preguntas frecuentes sobre la renovación del producto</a> en el sitio web de Tableau.</td></tr><tr><td>La fecha de mantenimiento de la clave de producto no está actualizada.</td><td>Si sabe que sus servicios de mantenimiento están al día, es posible que deba actualizar la fecha de caducidad de mantenimiento de la clave de producto.</td><td>Para actualizar la clave de producto con la fecha en la que caduca el servicio de mantenimiento actual, abra <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> y seleccione <span class="uicontrol">Ayuda</span> &gt; <span class="uicontrol">Administrar claves de productos</span>.<p>Seleccione la clave de producto y haga clic en <span class="uicontrol">Actualizar</span>. Cierre y reinicie <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p>Si con esto no se soluciona el error o la fecha de mantenimiento es incorrecta, póngase en contacto con el servicio de asistencia de Tableau.</p></td></tr><tr><td>Hay un retraso entre la publicación de la versión de mantenimiento y el aviso de actualización.</td><td>Puede haber un retraso de varios días entre el momento en que se publica la versión de mantenimiento y su disponibilidad a través del proceso de actualización del producto. Esto proporciona a usuarios y administradores tiempo para evaluar y probar la versión en su entorno antes de instalarla.</td><td>Si no quiere esperar al proceso de actualizaciones de productos automáticas, puede iniciar sesión en el <a href="http://customer.tableau.com/" target="_blank">Portal de clientes de Tableau</a> para descargar la versión de mantenimiento más reciente. Para obtener información sobre cómo descargar productos, consulte <a href="https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_download_and_install.htm#installer" target="_blank" class="xref">Instalar desde la interfaz de usuario</a> en esta guía.</td></tr><tr><td>Las actualizaciones de productos están desactivadas.</td><td>Como usuario o administrador, puede desactivar las actualizaciones de productos automáticas. De esta forma, podrá controlar cuándo se distribuyen las actualizaciones de productos a los equipos. Si se desactiva esta opción, se deshabilitará la opción de menú <span class="uicontrol">Habilitar actualizaciones automáticas de productos</span>. También deshabilita la opción de menú <span class="uicontrol">Buscar actualizaciones de productos</span>.</td><td>Si es un usuario, abra <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, vaya a <span class="uicontrol">Ayuda</span> &gt; <span class="uicontrol">Configuración y rendimiento</span> y desactive la marca de verificación situada junto a <span class="uicontrol">Habilitar actualizaciones automáticas de productos</span>. Luego, reinicie Tableau. Si el administrador ha desactivado las actualizaciones del producto en su instancia de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, esta opción no estará disponible.<p>Si es administrador, puede activar o desactivar las actualizaciones del producto para sus usuarios. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_product_updates_admin.htm" class="xref">Controlar las actualizaciones de productos de Tableau Desktop</a> en esta guía.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> sigue abierto en el equipo.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> solo buscará actualizaciones durante el inicio.</td><td>Salga y reinicie <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Cuando se reinicie <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, buscará actualizaciones de productos.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> no puede establecer contacto con el servidor de actualizaciones de productos de Tableau.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> debe poder acceder al archivo TableauAutoUpdate.xml para buscar actualizaciones del producto.</td><td>Asegúrese de que el equipo puede acceder al archivo TableauAutoUpdate.xml y de que este no contiene ningún mensaje de error en lugar de la información de actualización de Tableau. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_product_updates_admin.htm" class="xref">Controlar las actualizaciones de productos de Tableau Desktop</a> en esta guía.</td></tr></tbody></table>