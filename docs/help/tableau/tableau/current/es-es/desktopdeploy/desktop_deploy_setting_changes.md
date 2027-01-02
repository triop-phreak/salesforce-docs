---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e57f1ae146f60aaab1a702283f0cf2a9820a40ff5d4975001f543453166c2048
title: Cambiar la configuración de instalación después de la instalación
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/desktopdeploy/desktop_deploy_setting_changes.md
canonical_url: https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_setting_changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8333e8473e583cc9f9209fc0143d7bf842ff49506a000e57171f76a31a62857
description: Change Tableau Desktop installation settings after install, like language and repository location.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Cambiar la configuración de instalación después de la instalación

Al instalar Tableau Desktop y Tableau Prep Builder, hay varias funciones que están activadas de forma predeterminada. Por ejemplo, las actualizaciones productos automáticas de Tableau Desktop o la capacidad para guardar automáticamente libros de trabajo del usuario se incluyen como parte de la instalación. Sin embargo, es posible que tenga algunas funciones a las que desea que los usuarios no tengan acceso, como la capacidad para cargar archivos y registros de volcado de bloqueo. Como administrador puede desactivar algunas de estas funciones.

En el caso de Windows, también puede configurar el contenido personalizado para que se muestre en el panel Descubrir, reemplazar los libros de trabajo del acelerador con libros de trabajo personalizados de muestra y desactivar algunas funcionalidades durante la instalación. Para obtener una lista de estas funcionalidades, consulte las [Instalar desde la línea de comandos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#installer_properties) en Instalar Tableau Desktop y Tableau Prep Builder desde la línea de comandos.

En el caso de Mac, solo puede configurar el contenido del panel Descubrir personalizado, reemplazar los libros de trabajo de acelerador por libros de trabajo personalizados o desactivar algunas funcionalidades después de la instalación. Para configurar el contenido personalizado del panel Descubrir, reemplazar los libros de trabajo de muestra por libros de trabajo personalizados o para cambiar la configuración después de la instalación (tanto en Windows como en Mac), puede cambiar el registro o el archivo `.plist` y luego reiniciar la aplicación para ver los cambios.

Para implementar los cambios en equipos remotos, exporte la configuración desde el archivo del Registro (Windows) o el archivo .plist (Mac), modifique la configuración que desee desactivar y, luego, utilice el archivo modificado para crear un script automatizado para enviar las actualizaciones a cada equipo que tenga Tableau Desktop instalado.

> [!IMPORTANT]
> 
> **Importante**: realice siempre una copia de seguridad del archivo de registro antes de hacer cambios en él. Editar el registro de Windows de forma incorrecta puede tener efectos negativos en el equipo.

## Establecer el idioma mostrado (opcional)

Al ejecutar por primera vez Tableau Desktop o Tableau Prep Builder, reconoce la configuración regional del equipo mediante la opción Configuración regional del usuario y utiliza el idioma adecuado si se admite. Si utiliza un idioma no admitido, el idioma predeterminado de la aplicación es el inglés.

Para Tableau Prep Builder, el idioma con que se muestran los números y las fechas se basa en la configuración regional del sistema operativo del equipo en el que se haya instalado la aplicación. Para Tableau Desktop, puede configurar el formato de la fecha y de los números para los libros. Para obtener más información, consulte [Idioma y configuración regional](https://help.tableau.com/current/pro/desktop/es-es/workbook_language.htm) en la ayuda para usuarios de Tableau.

Para configurar Tableau Desktop o Tableau Prep Builder para mostrar la interfaz de usuario (menús, mensajes, etc.) en un idioma diferente, haga lo siguiente y luego reinicie la aplicación para aplicar el cambio.

1. Seleccione Ayuda en el menú superior.
2. Seleccione Elegir idioma.
3. Seleccione el idioma en la lista.

## Cambiar la ubicación de Mi repositorio de Tableau (opcional)

Durante la instalación, Tableau Desktop y Tableau Prep Builder crean automáticamente una estructura de carpetas de Mi Repositorio de Tableau <aplicación> en la carpeta de documentos de su equipo. Si necesita mover este repositorio a otra ubicación (por ejemplo, porque necesita tener los datos en un servidor de red en lugar de en un equipo local), puede especificar una nueva ubicación y dirigir Tableau Desktop o Tableau Prep Builder a la nueva carpeta.

Cuando establezca una nueva ubicación para el repositorio, se aplican las reglas siguientes:

- La nueva carpeta debe ser un directorio.
- Debe tener permisos para escribir en la nueva carpeta.
- La nueva carpeta no puede estar ubicada en la estructura de carpetas actual de Mi Repositorio de Tableau.

**Nota**: cambiar la ubicación del repositorio no mueve los archivos contenidos en el repositorio original. En lugar de ello, Tableau creará un nuevo repositorio donde puede almacenar los archivos.

1. Abra Tableau Desktop o Tableau Prep Builder.
2. En el menú superior, seleccione Archivo \>Ubicación del repositorio.
3. En el cuadro de diálogo Seleccionar carpeta del repositorio, seleccione una nueva carpeta que actuará como la nueva ubicación del repositorio.
4. Reinicie la aplicación para usar el nuevo repositorio.

## Configurar el panel Descubrir para mostrar contenido personalizado (solo Tableau Desktop)

De forma predeterminada, Tableau proporciona información como enlaces a formación, entradas de blog y visualizaciones públicas en el panel Descubrir de Tableau Desktop para ayudar a los usuarios a empezar a usar Tableau. El panel Descubrir se muestra durante el lanzamiento y persiste en la página de Inicio para que estos enlaces e información estén siempre al alcance de los usuarios.

![Panel Descubrir de Tableau.](/tableau/current/es-es/desktopdeploy/es-es/Img/custom_discover_pane1.png)

Sin embargo, es posible que desee utilizar el panel Descubrir para mostrar contenido específico de su organización. Para ello, puede crear su propia página web para el contenido alojado en un servidor web que usted proporcione utilizando una URL habilitada para https, y luego utilizar la clave del panel Descubrir y un valor DiscoverPaneURL para sustituir el contenido predeterminado proporcionado por Tableau por el contenido de su página web personalizada.

**Nota:** para obtener mejores resultados, no utilice páginas web que incluyan javascript o redirecciones.

![Panel Descubrir de Tableau.](/tableau/current/es-es/desktopdeploy/es-es/Img/custom_discover_pane2.png)

Para ayudarle a empezar, Tableau Desktop proporciona una [plantilla](https://github.com/tableau/discover-pane-template) que modela el mismo diseño que el panel Descubrir de Tableau. Simplemente descargue la plantilla y reemplace los enlaces con el contenido personalizado. La plantilla incluye una sección para las métricas, la estructura del diseño y los enlaces al contenido.

### Windows

Puede configurar el panel Descubrir para que apunte a su página web personalizada durante la instalación cuando realice la instalación utilizando la línea de comandos, añadiendo la propiedad `DISCOVERPANEURL="<https://YourWebPage.com>"` a la línea de comandos. Si desea configurar el panel Descubrir para utilizar su contenido personalizado una vez finalizada la instalación, siga los pasos que se indican a continuación. Reinicie la aplicación para ver los cambios.

1. Como administrador del equipo en el que está instalado Tableau, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Abra el editor del Registro (`regedit.exe`).
3. Vaya a la siguiente ruta de registro:
    
    `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>`. Por ejemplo: `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2020.1`
4. Haga clic con el botón derecho del ratón en su versión de Tableau y seleccione Nueva > Clave y llámela DiscoverPane.
5. En el panel derecho de la nueva clave DiscoverPane, haga clic con el botón derecho y seleccione Nuevo > Valor de cadena y asígnele el nombre DiscoverPaneURL .
6. Haga clic con el botón derecho del ratón en el nuevo valor de la cadena DiscoverPaneURL y seleccione Modificar. Luego, en el cuadro de diálogo Editar cadena, en el campo Datos de valor, introduzca la URL de su página web personalizada. Su contenido debe estar alojado utilizando una URL habilitada para https. No se admite el uso de una URL habilitada para http.
    
     Por ejemplo: `https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_user.htm`.
    
    ![Editor de registro que muestra directorios y configuraciones para varios programas, incluido Tableau.](/tableau/current/es-es/desktopdeploy/es-es/Img/custom_discover_pane_Regedit.png)
7. Para restablecer el panel Descubrir al contenido predeterminado de Tableau Desktop, modifique el valor de DiscoverPaneURL y borre la URL de la página web personalizada que introdujo, dejando el campo de Valor de datos en blanco. Al reiniciar Tableau Desktop, el panel Descubrir mostrará el contenido predeterminado de Tableau.

### Mac

Modifique la ruta /Users/<local user>/Library/Preferences/com.tableau.Tableau-<version>.plist añadiendo una clave DiscoverPane y un valor DiscoverPaneURL. Reinicie la aplicación para ver los cambios.

1. Configure el valor de su URL personalizada ejecutando el siguiente comando desde el símbolo del sistema de Terminal. Utilice las mismas mayúsculas que se indican a continuación.
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL <https://YourWebPageURL>`
    
    Por ejemplo, en Tableau Desktop 2020.1, use este comando:
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_user.htm`
2. Para restablecer el panel Descubrir al contenido predeterminado de Tableau Desktop, ejecute este comando:
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL " "`
    
    Al reiniciar Tableau Desktop, el panel Descubrir mostrará el contenido predeterminado de Tableau.

## Reemplazar libros de trabajo de acelerador con libros de trabajo personalizados (solo Tableau Desktop)

De forma predeterminada, Tableau proporciona tres aceleradores empaquetados para ayudar a los usuarios a explorar Tableau. (Antes de la versión 2022.2, estos aceleradores se denominaban libros de trabajo de muestra). A partir de la versión 2021.3, puede crear hasta 5 libros de trabajo empaquetados dirigidos a sus usuarios específicos y reemplazar los aceleradores que Tableau proporciona en la página de inicio, sección Aceleradores con sus libros de trabajo personalizados.

**Nota**: Al instalar Tableau Server, puede optar por incluir libros de trabajo de muestra en el sitio predeterminado. Si ha marcado la opción Incluir muestras durante la instalación, puede publicar libros de trabajo personalizados desde Tableau Desktop en el proyecto Muestras de Tableau en su servidor.

![Aceleradores de Tableau ofrecidos en la página de conexión.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_custom_samples.png)

Los libros de trabajo de muestra deben cumplir los siguientes requisitos:

- Puede incluir un máximo de 5 libros de trabajo de muestra a la vez.
- Solo se admiten archivos de libros de trabajo empaquetados (.twbx).
- Los libros de trabajo se deben almacenar en un directorio en un equipo local al que Tableau y el usuario tengan acceso de lectura. Los directorios de red no son compatibles.
- Los nombres de archivo del libro de trabajo no pueden contener los caracteres ', ", <,> o &.

**Nota** : Las muestras personalizadas no se conservan cuando se actualiza a una nueva versión (por ejemplo, 2021.4). Deberá especificar la ruta del archivo para sus muestras personalizadas al instalar su actualización a través de la línea de comando o modificar el registro (Windows) o .plist (MacOS) después de la actualización.

### Antes de empezar

**Windows y Mac**

Cree un directorio en su equipo local donde se almacenan las muestras y agregue hasta 5 archivos de libros de trabajo empaquetados de muestra (.twbx).

Puede reemplazar los archivos del libro de trabajo según sea necesario, pero 5 es la cantidad máxima de libros de trabajo que se pueden mostrar en la página de Inicio. Para obtener información sobre cómo reemplazar libros de trabajo personalizados, consulte [Gestionar libros de trabajo personalizados](#manage_custom_samples) .

### Windows

**En la línea de comandos**

Cuando instale la línea de comandos, establezca la propiedad `CUSTOMSAMPLESDIR="path to directory"`.

Por ejemplo: `tableauDesktop-64bit-2021-3-0.exe /quiet /norestart ACCEPTEULA=1 CUSTOMSAMPLESDIR="C:\Users\mkim\Documents\My Tableau Repository\CustomSamples"`

Cuando inicie Tableau Desktop, debería ver sus muestras personalizadas en la página de inicio.

**Instalación posterior desde el registro**

Para configurar el directorio de muestras personalizado una vez completada la instalación, siga estos pasos. Reinicie la aplicación para ver los cambios.

1. Como administrador del equipo en el que está instalado Tableau, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Abra el editor del Registro (`regedit.exe`).
3. Vaya a la siguiente ruta de registro:
    
    `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>`. Por ejemplo: `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2021.3`
4. Cree una nueva carpeta llamada Muestras . Haga clic con el botón derecho en la carpeta de la versión de Tableau, seleccione Nuevo > Clave y luego cambie el nombre de la nueva carpeta.
    
    ![Un menú de la versión de Tableau que muestra opciones para crear una nueva clave.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_custom_samples1.png)
5. Haga clic con el botón derecho en la carpeta Muestras que acaba de crear y seleccione Nuevo > Valor de cadena y asígnele el nombre CustomSamplesDir.
    
    ![Un menú desplegable con opciones como "Nuevo", "Buscar..." y "Eliminar".](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_custom_samples2.png)
6. Haga clic con el botón derecho del ratón en el nuevo valor de la cadena CustomSamplesDir y seleccione Modificar. Luego, en el cuadro de diálogo Editar cadena , en el campo Información del valor, indique la ruta completa del archivo de Windows al directorio que configuró anteriormente.
    
    ![Una ventana del editor de registro que muestra una jerarquía de carpetas y archivos.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_custom_samples3.png)
7. Reinicie Tableau Desktop para ver sus cambios. La sección ahora se titula Sus libros de trabajo personalizados.
    
    ![Página de conexión de Tableau con libros de trabajo personalizados.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_custom_samples4.png)
8. Para restablecer el contenido original de Tableau Desktop, modifique el valor de CustomSamplesDir y borre la ruta del directorio personalizada que indicó, dejando el campo de Valor de datos en blanco. Al reiniciar Tableau Desktop, la sección Aceleradores en la página de inicio mostrará el contenido predeterminado de Tableau.

### Mac

Modifique la ruta /Users/<local user>/Library/Preferences/com.tableau.Tableau-<version>.plist añadiendo una clave Samples.CustomSamplesDir y el valor de la ruta del directorio de muestras. Reinicie la aplicación para ver los cambios.

1. Configure el valor de su directorio de muestras especializadas ejecutando el siguiente comando desde el símbolo del sistema de Terminal. Utilice las mismas mayúsculas que se indican a continuación.
    
    `defaults write com.tableau.Tableau-<version> Samples.CustomSamplesDir <your directory path>`
    
    Por ejemplo, en Tableau Desktop 2021.3, use este comando:
    
    `defaults write com.tableau.Tableau-2021.3.0 Samples.CustomSamplesDir "/Users/mkim/Documents/My Tableau Repository/CustomSamples"`
2. Para restablecer el contenido predeterminado de Tableau Desktop, ejecute este comando:
    
    `defaults write com.tableau.Tableau-<version> Samples.CustomSamplesDir " "`
    
    Al reiniciar Tableau Desktop, la sección Aceleradores en la página de inicio mostrará el contenido predeterminado de Tableau.

### Gestionar libros de trabajo personalizados

Cuando añade libros de trabajo de muestra personalizados a Tableau Desktop, un archivo custom.manifest y las imágenes en miniatura de la hoja de trabajo se generan automáticamente en la carpeta de muestras personalizadas que creó cuando abrió la aplicación por primera vez.

Al reemplazar libros de trabajo de muestra personalizados con libros de trabajo nuevos, deberá eliminar el archivo custom.manifest para que se pueda generar un nuevo archivo. Eliminar las imágenes en miniatura de la hoja de trabajo es opcional.

![Una ventana que muestra una lista de archivos, incluido un documento y varios gráficos de líneas.](/tableau/current/es-es/desktopdeploy/es-es/Img/desktop_deploy_custom_samples5.png)

1. Navegue a la carpeta de muestras personalizadas en su directorio local.
2. Elimine el archivo custom.mainfest.
3. Elimine o mueva los libros de trabajo y las imágenes en miniatura de la hoja de trabajo (opcional) para esos libros de trabajo de la carpeta de muestras personalizadas.
4. Añada sus nuevos libros de trabajo empaquetados (.twbx) a su carpeta de muestras personalizadas.
5. Reinicie la aplicación.

## Desactivar actualizaciones del producto

Con la función Actualizaciones de productos, los usuarios reciben actualizaciones de productos de forma automática y pueden buscar actualizaciones de mantenimiento e instalarlas en el momento en que están disponibles. Para desactivar las actualizaciones de productos una vez instalado Tableau Desktop, debe actualizar la clave `AutoUpdateAllowed` en el registro (Windows) o en el archivo `.plist` (Mac) para cada equipo en el que esté instalado Tableau.

### Windows

1. Como administrador del equipo en el que está instalado Tableau, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Abra el editor del Registro (`regedit.exe`).
3. Establezca el valor de la clave del Registro `AutoUpdateAllowed` en `0`. En la siguiente tabla se indica la ubicación de la clave para distintos productos.

<table><tbody><tr><td style="font-weight: bold;">Producto</td><td style="font-weight: bold;">Ubicación (Tableau y Windows de 64 bits)</td></tr><tr><td><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr><tr><td><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau Public <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr><tr><td><p>Tableau Reader</p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau Reader <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr></tbody></table>

Para volver a habilitar las actualizaciones de productos, siga el mismo procedimiento anterior, pero establezca la clave del Registro en `1` en lugar de `0`.

### Mac

Ejecute uno de los siguientes comandos desde la línea de comando del terminal.

<table><thead><tr><th>Producto</th><th>Comando</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><code>defaults write com.tableau.Tableau-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code><p>Por ejemplo, en <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 2019.1, use este comando:</p><p><code>defaults write com.tableau.Tableau-2019.1 AutoUpdate.AutoUpdateAllowed "0"</code></p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</td><td><code>defaults write com.tableau.Tableau-Public-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code></td></tr><tr><td>Tableau Reader</td><td><code>defaults write com.tableau.Tableau-Reader-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code></td></tr></tbody></table>

Para volver a habilitar las actualizaciones de productos, ejecute el mismo comando, pero especifique `1` en lugar de `0`.

## Desactivar la recuperación de archivos

La función de recuperación de archivos permite que Tableau Desktop y Tableau Prep Builder (versión 2020.3.3 y posteriores) guarden los libros de trabajo o archivos de flujo de los usuarios, de manera que no pierdan el trabajo en caso de que la aplicación se detenga de forma inesperada. Cuando el usuario vuelva a abrir Tableau, se mostrará un cuadro de diálogo con una lista de los archivos recuperados para seleccionarlos. El usuario puede abrir sus archivos recuperados y seguir donde lo dejó, o bien puede eliminar todos los archivos que no necesite. Si elimina los archivos, se descartarán todos los cambios efectuados desde la última vez que guardó los datos.

Si elimina todos los archivos recuperados de Tableau Desktop o de la carpeta Flujos recuperados de Tableau Prep Builder, el cuadro de diálogo de recuperación no volverá a aparecer hasta que se hayan generado los nuevos archivos recuperados.

La función de recuperación de archivos está habilitada de forma predeterminada. Si desea deshabilitarla, puede cambiar la configuración de la propiedad `AUTOSAVE` (Tableau Desktop) o la configuración maestro.appSettings.autosave (Tableau prep Builder). Haga clic en la pestaña del producto para ver los pasos para desactivar la recuperación de archivos.

Al desactivar la función de recuperación de archivos, la opción de menú Habilitar guardado automático no estará disponible para el usuario. Si desea volver a habilitar la función después de la instalación, puede implementar una actualización del Registro (o del archivo .plist si tiene un equipo Mac) para cambiar el ajuste de la propiedad `AUTOSAVE` en cada equipo que tenga Tableau instalado. Para obtener más información sobre cómo controlar este valor durante la instalación desde la línea de comandos, consulte [Instalar desde la línea de comandos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#installer_properties).

Para desactivar la recuperación de archivos una vez instalado Tableau Desktop, debe actualizar la clave `AutosaveAllowed` en el registro (Windows) o en el archivo `.plist` (Mac) para cada equipo en el que esté instalado Tableau.

### Windows

1. Como administrador del equipo en el que está instalado Tableau Desktop, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Abra el Editor del Registro (`regedit.exe`).
3. Establezca el valor de la clave del Registro `AutosaveAllowed` en `0`.
    
    Ubicación de la clave del Registro: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau _<version>_\Autosave`

Para volver a habilitar la función de recuperación de archivos, siga el mismo procedimiento anterior, pero establezca la clave del Registro `AutosaveAllowed` en `1` en lugar de `0`.

### Mac

Ejecute el siguiente comando desde la línea de comando del terminal.

`defaults write com.tableau.Tableau-_<version>_ Autosave.AutosaveAllowed "0"`

Por ejemplo, en Tableau Desktop 2020.3, use este comando:

`defaults write com.tableau.Tableau-2020.3 Autosave.AutosaveAllowed "0"`

Para volver a habilitar la recuperación de archivos, ejecute el mismo comando, pero especifique `Autosave.AutosaveAllowed "1"` en lugar de `"0"`.

Durante la instalación, puede desactivar la función de recuperación de archivos desde la línea de comandos (Windows) o desactivando la casilla de verificación Habilitar recuperación de bloqueo en el paso Tipo de instalación de la sección de instalación personalizada (MacOS). Para obtener información sobre cómo desactivar la función de recuperación de archivos durante la instalación, consulte [Antes de comenzar](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_download_and_install.htm#Install).

Para habilitar o desactivar la función de recuperación de archivos después de instalar Tableau Prep Builder, debe cambiar la propiedad de la configuración de `maestro.appSettings.autosave` de cada equipo en el que esté instalado Tableau Prep Builder.

### Windows

1. Como administrador del equipo donde está instalado Tableau Prep Builder, vaya a la carpeta de la aplicación. Por ejemplo:
    
    `C:\Program Files\Tableau\Tableau Prep Builder 2020.3\resources\app`
2. En la carpeta de la app, abra el archivo `application.properties`.
3. Configure `maestro.appSettings.autosave=false`

Para volver a habilitar la recuperación de archivos, siga el mismo procedimiento, pero establezca `maestro.appSettings.autosave=true`.

### Mac

1. Vaya a `/Library/Application Support/Tableau Prep Builder/`.
2. Abra el archivo `application.properties` en un editor de texto.
3. Cambie `maestro.appSettings.autosave=true` por `maestro.appSettings.autosave=false`.
4. Guarde los cambios y cierre el archivo.

Para volver a habilitar la recuperación de archivos, siga el mismo procedimiento, pero cambie `maestro.appSettings.autosave=false` a `maestro.appSettings.autosave=true`.

## Desactivar informes de uso

Tableau recopila datos que nos ayudan a saber cómo se están utilizando nuestros productos para que podamos mejorar las funciones y desarrollar otras nuevas. Todos los datos de uso se recopilan y gestionan de acuerdo con la [Política de privacidad](https://www.salesforce.com/company/privacy/). Si no quiere participar en esta opción, puede excluirse durante la instalación o después de ella.

Para obtener información sobre los tipos de datos que recopilamos, consulte [Datos de uso de productos de Tableau](https://www.tableau.com/es-es/product-usage-data).

Si no quiere participar en esta opción, desactive la casilla de verificación durante la instalación; o bien, desde la línea de comandos (Windows), añada una línea de comandos con la propiedad `SENDTELEMETRY="0"`.

Para obtener información sobre cómo deshabilitar esta opción en la interfaz de usuario, consulte [Instalar desde la interfaz de usuario](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_download_and_install.htm). Para obtener más información sobre cómo desactivar esta opción desde la línea de comandos, consulte [Instalar desde la línea de comandos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#Installer_options).

Incluso cuando deshabilita el envío de datos de uso del producto, ciertos datos básicos del producto se envían a Tableau. Si no desea enviar datos básicos del producto a Tableau, también puede deshabilitar esta opción. Para obtener más información, consulte [Datos básicos de producto](https://help.tableau.com/current/desktopdeploy/es-es/usage_data_basic_product_data.htm).

Para excluir esta opción después de la instalación, siga uno de estos procedimientos:

### Desde el producto

1. Abra Tableau Desktop.
2. En el menú superior, seleccione Ayuda > Configuración y rendimiento.
3. Haga clic en No enviar datos de uso del producto.
    
    ![El submenú Configuración y rendimiento que muestra la opción para no compartir datos de uso del producto.](/tableau/current/es-es/desktopdeploy/es-es/Img/prep_usage_data_optout.png)

### Desde el Registro

Para desactivar los informes de uso en el nivel del sistema, siga las instrucciones de su sistema operativo.

**Windows**

Abra una línea de comando y ejecute el siguiente comando:

`REG ADD "HKLM\Software\Tableau\<Tableau Version>\Telemetry" /v TelemetryEnabled /t REG_DWORD /d 0`

Como alternativa, siga estos pasos.

1. Como administrador del equipo en el que está instalado Tableau Desktop, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Abra el editor del Registro (`regedit.exe`).
3. Establezca el valor de la clave del Registro `TelemetryEnabled` en `0`.
    
    Ubicación de la clave del Registro: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau _<version>_\Telemetry`

Para volver a habilitar los informes de uso, siga el mismo procedimiento anterior, pero establezca la clave del Registro en `1` en lugar de `0`.

Mac

Ejecute el siguiente comando desde la línea de comando del terminal.

`defaults write com.tableau.Tableau-_<version>_ Telemetry.TelemetryEnabled "0"`

Por ejemplo, en Tableau Desktop 2019.4, use este comando:

`defaults write com.tableau.Tableau-2019.4 Telemetry.TelemetryEnabled "0"`

Para volver a habilitar los informes de uso, ejecute el mismo comando, pero especifique `1` en lugar de `0`.

Para excluir esta opción después de la instalación, siga uno de estos procedimientos:

### Desde el producto

1. Abra Tableau Prep Builder como administrador.
    
    - **Windows**: haga clic con el botón derecho en la aplicación y seleccione Ejecutar como administrador.
    - **MacOS**: desde el símbolo del sistema Terminal, ejecute `sudo /Applications/Tableau\ Prep\ Builder\ <version>.app/Contents/MacOS/Tableau\ Prep\ Builder` .
2. En el menú superior, seleccione Ayuda > Configuración y rendimiento.
3. Haga clic en No enviar datos de uso del producto.
    
    **Nota**: En la versión 2019.3.2 y anteriores, haga clic en Compartir datos de uso para mejorar Tableau Prep Builder para desactivar la marca de verificación.
    
    ![El submenú Configuración y rendimiento que muestra la opción para no compartir datos de uso del producto.](/tableau/current/es-es/desktopdeploy/es-es/Img/prep_usage_data_optout.png)

#### Desde el archivo de propiedades

**Windows**

1. Vaya a la carpeta de aplicaciones en el directorio donde está instalado Tableau Prep Builder. Por ejemplo: `C:\Program Files\Tableau\Tableau Prep Builder <version>\resources\app`
2. Abra el archivo telemetryConfig.properties en un editor de texto.
3. Cambie `maestro.telemetry.enabled=true` por `maestro.telemetry.enabled=false`.
4. Guarde los cambios y cierre el archivo.

**Mac**

Si usa un equipo Mac, esta configuración es específica del usuario. Esta configuración no se aplica a ningún otro usuario del sistema, a menos que reinstale la aplicación.

1. Vaya a `~/Library/Application Support/Tableau Prep Builder/`.
2. Abra el archivo telemetryConfig.properties en un editor de texto.
3. Cambie `maestro.telemetry.enabled=true` por `maestro.telemetry.enabled=false`.
4. Guarde los cambios y cierre el archivo.

## Desactivar informes de errores

Si Tableau Desktop o Tableau Prep Builder tienen un problema y se cierran de forma inesperada, se generarán registros y archivos de volcado de memoria en la carpeta Logs del repositorio Mi Tableau o Mi Tableau Prep Builder. Esta opción está habilitada de forma predeterminada.

Los datos de estos archivos pueden incluir información específica de la máquina, una instantánea del contenido de la memoria en el momento del bloqueo (aquí se puede incluir detalles de la actividad de la aplicación, información de la conexión de datos, acciones realizadas por el usuario o los datos que se trabajaban en Tableau) e información identificable por el cliente.

Si su organización sigue reglamentos de privacidad de datos, puede deshabilitar esta opción. Tendrá que completar varios pasos para deshabilitar esta opción para Tableau Desktop, en comparación con Tableau Prep Builder. Haga clic en las pestañas siguientes para ver las instrucciones para su aplicación.

Para Tableau Desktop, la próxima vez que el usuario abra la aplicación, se abrirá un cuadro de diálogo que permite al usuario realizar una de las acciones siguientes:

- Cargar los archivos de bloqueo.
- Rechazar la subida de los archivos de bloqueo.
- Cancelar permanentemente la subida de los archivos de bloqueo.

Si el usuario sube los archivos, se comprimen en un paquete cifrado mediante una clave de 2048 bits y se envía a Tableau para que un ingeniero pueda analizar e identificar los problemas que provocaron el bloqueo.

El paquete cifrado incluye:

- Archivos de volcado de bloqueo (.dmp)
- Archivos de registro de error relacionados con el bloqueo (.log)
- Archivos de manifiesto relacionados con el bloqueo (.maifest)

Si su organización sigue normativas de privacidad de datos, puede deshabilitar este mensaje para que no se muestre mediante la edición del registro (Windows) o la ejecución de un script (Mac) en cada escritorio y, de esta forma, impedir que los usuarios suban los registros y archivos de volcado de memoria de bloqueo.

### Windows

1. Como administrador del equipo en el que está instalado Tableau, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Abra el Editor del Registro (`regedit.exe`).
3. Establezca el valor de la clave del Registro `CrashReportUpload` en `2`.
    
    Ubicación de la clave del Registro: `HKEY_CURRENT_USER\Software\Tableau\_<version>_\Prompts`

### Mac

Ejecute el siguiente comando desde la línea de comando del terminal:

`defaults write com.tableau-<TABLEAU VERSION>.plist Prompts.CrashReportUpload -string 2`

Por ejemplo, en Tableau Desktop 2019.1, use este comando:

`defaults write com.tableau.Tableau-2019.1.plist Prompts.CrashReportUpload -string 2`

Para Tableau Prep Builder en Windows, puede desactivar la opción de informe de errores durante la instalación; para hacerlo, desactive la casilla de verificación Habilitar informe de errores en el cuadro de diálogo Personalizar, o bien incluya la propiedad `CRASHDUMP="0"` en la línea de comandos.

Para desactivar esta opción después de la instalación, añada la línea `maestro.enable_fault_reporting=false` a la sección de propiedades de la aplicación del archivo application.properties.

El archivo se encuentra en `C:\Program Files\Tableau\<Tableau Prep Builder version>\resources\app`.

## Desactivar los objetos de página web para dashboard (solo Tableau Desktop)

Los objetos de página web muestran las URL objetivo en una sección de un dashboard. Durante la instalación, consulte [Instalar desde la línea de comandos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#installer_properties) para deshabilitar la visualización de direcciones URL en estos objetos. Después de la instalación, complete los pasos a continuación.

### Windows

1. Como administrador del equipo en el que está instalado Tableau, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Abra el Editor del Registro (`regedit.exe`).
3. Establezca el valor de la clave del Registro `WebViewToggleWebZonesEnabled` en `0`.
    
    Ubicación de la clave del Registro: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\_<version>_\Settings`

### Mac

Ejecute el siguiente comando desde la línea de comando del terminal.

`defaults write /Library/Preferences/com.tableau.Tableau-<version>.plist Settings.WebViewToggleWebZonesEnabled -integer 0`

Por ejemplo, en Tableau Desktop 2020.4, use este comando:

`defaults write /Library/Preferences/com.tableau.Tableau-2020.4.plist Settings.WebViewToggleWebZonesEnabled -integer 0`

Para volver a habilitar los objetos de página web, ejecute el mismo comando, pero especifique `-integer 1` en lugar de `-integer 0`.

## Desactivar las extensiones de dashboard y visualizaciones (solo Tableau Desktop)

Las extensiones de dashboard y visualizaciones amplían la funcionalidad y capacidades visuales nativas de dashboards de Tableau con la ayuda de aplicaciones web creadas por Tableau y desarrolladores de terceros.

Tableau admite dos estándares de extensiones: extensiones de confianza de Tableau, que se ejecutan en servidores web de Tableau y se someten a revisiones dirigidas por Tableau antes de su implementación, o extensiones habilitadas por red, que se ejecutan en servidores web de terceros. Las extensiones habilitadas por red admiten situaciones, incluidos casos en los que las extensiones se alojan directamente dentro de su red local o por un servicio de terceros ajeno a Tableau fuera de su red local, como un servicio de producción proporcionado por un desarrollador asociado... Para obtener más información sobre las extensiones de dashboard y visualizaciones, consulte [Usar extensiones de dashboard](https://help.tableau.com/current/pro/desktop/es-es/help.htm#dashboard_extensions.htm) y [Agregar extensiones de visualización a su hoja de trabajo](https://help.tableau.com/current/pro/desktop/es-es/viz_extensions.htm). Para obtener más información acerca de las opciones de implementación, consulte [Extensión de seguridad: práctica recomendada para la implementación](https://help.tableau.com/current/server/es-es/security_extensions.htm).

Las extensiones están habilitadas de forma predeterminada, lo que permite el uso de extensiones de confianza de Tableau y extensiones habilitadas por red en Tableau Desktop. Las extensiones de confianza de Tableau se ejecutan automáticamente, mientras que las extensiones habilitadas por red requieren permiso del usuario antes de ejecutarse.

Si desea deshabilitar las extensiones durante la instalación, establezca las siguientes propiedades. Para obtener más información, consulte [Instalar desde la línea de comandos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#installer_properties).

- `DISABLEEXTENSIONS="1"`: Desactiva todos los tipos de extensiones.
- `DISABLENETWORKEXTENSIONS`\= "1": Desactiva solo las extensiones habilitadas por red.
- `DISABLESANDBOXEXTENSIONS`\="1": Desactiva solo las extensiones con sandbox alojadas por Tableau
- `DISABLETABTRUSTEDEXTENSIONS` ="1": Desactiva solo las extensiones creadas por Tableau alojadas por Tableau
- `DISABLE3PTRUSTEDEXTENSIONS` ="1": Desactiva solo las extensiones creadas por socios de confianza de Tableau alojadas por Tableau
    
    Estas configuraciones deshabilitarán el uso de extensiones o tipos específicos de extensiones para la instalación de Tableau Desktop. Los usuarios seguirán viendo opciones para cargar extensiones de dashboard y visualización, y tendrán acceso a Tableau Exchange, pero Tableau Desktop bloqueará el uso de extensiones para que no se ejecuten en función de las configuraciones aplicadas.

### Deshabilitar todas las extensiones después de la instalación

Para deshabilitar todas las extensiones después de la instalación, edite el registro (Windows) o ejecute un script (MacOS) en cada escritorio siguiendo las instrucciones que se indican a continuación.

#### Windows

1. Como administrador del equipo en el que está instalado Tableau, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Abra el Editor del Registro (`regedit.exe`).
3. Establezca la clave del Registro `DisableExtensions` en 1.
    
    Ubicación de la clave del Registro: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>\Settings\Extensions\DisableExtensions`

#### Mac

Ejecute el siguiente comando desde la línea de comando del terminal:

`defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableExtensions "1"`

Por ejemplo, en Tableau Desktop 2019.4, use este comando:

`defaults write com.tableau.tableau-2019.4.plist Settings.Extensions.DisableExtensions "1"`

### Deshabilitar tipos específicos de extensiones después de la instalación

A partir de Tableau Desktop 2025.3, los administradores de escritorio pueden habilitar y deshabilitar tipos específicos de extensiones después de la instalación. Edite el registro (Windows) o ejecute un script (MacOS) en cada escritorio siguiendo las instrucciones que se indican a continuación.

#### Windows

Como administrador del equipo en el que está instalado Tableau, haga una copia de seguridad del archivo de registro antes de modificarlo.

Abra el Editor de registro (regedit.exe)

Actualice cualquiera de las siguientes claves del registro a 1 para deshabilitar el uso en cada tipo de extensión:

- `DISABLENETWORKEXTENSIONS`\= "1": Desactiva solo las extensiones habilitadas por red.
- `DISABLESANDBOXEXTENSIONS`\="1": Desactiva solo las extensiones con sandbox alojadas por Tableau
- `DISABLETABTRUSTEDEXTENSIONS` \="1": Desactiva solo las extensiones creadas por Tableau alojadas por Tableau
- `DISABLE3PTRUSTEDEXTENSIONS` \="1": Desactiva solo las extensiones creadas por socios de confianza de Tableau alojadas por Tableau

Ubicación de la clave del Registro: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>\Settings\Extensions\`

#### Mac

Ejecute uno de los siguientes comandos desde la línea de comandos del terminal.

- Para deshabilitar solo las extensiones habilitadas por red:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableNetworkExtensions` "1"
- Para desactivar solo las extensiones con sandbox alojadas en Tableau:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableSandboxExtensions` "1"
- Para desactivar las extensiones creadas por Tableau y alojadas en Tableau:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableTabTrustedExtensions` "1"
- Para desactivar solo las extensiones creadas por socios de confianza de Tableau alojadas por Tableau:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.Disable3PTrustedExtensions` "1"

Por ejemplo, para deshabilitar el uso solo de extensiones habilitadas por red en Tableau Desktop 2025.3 en un equipo Mac, use este comando:

`defaults write com.tableau.tableau-2025.3.plist Settings.Extensions.DisableNetworkExtensions` "1"

## Cambiar la ubicación de la carpeta de registro

Para cambiar la ubicación predeterminada de la carpeta de registro en Tableau Desktop, consulte el Artículo de conocimiento [Cambiar la ubicación de la carpeta de registro en Tableau Desktop](https://help.salesforce.com/s/articleView?id=005166930&type=1).