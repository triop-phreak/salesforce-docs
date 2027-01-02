---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ee732e612e65406d49b3d6736530c6b5573ff9e660a2fbaa671afc7bb7e4d1c
title: Utilice funciones de datos para validar sus datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_validate_data.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_validate_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33d8cc55d0f84001b70fa1b24a7393d02b5be4d6e5b47aacc336169cbbd435aa
description: Use standard and custom data roles to validate data in Tableau Prep.
products:
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Utilice funciones de datos para validar sus datos

**Nota:** los propietarios de fuentes de datos y los administradores de Tableau pueden agregar sinónimos para nombres y valores de campos de datos específicos para Pregunte a los datos.Para obtener información sobre el uso de roles de datos para Pregunte a los datos, consulte [Agregar sinónimos para Pregunte a los datos](https://help.tableau.com/current/pro/desktop/es-es/ask_data_synonyms.htm) en la ayuda de Tableau Desktop.

> [!WARNING]
> 
> **Nota**: La funcionalidad Pregunte a los datos de Tableau se retiró de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2.

Utilice funciones de datos para identificar rápidamente si los valores de un campo son válidos o no.Tableau Prep proporciona un conjunto estándar de funciones de datos que puede seleccionar. También puede crear las suyas propias con los valores de campo únicos de su conjunto de datos.

Al asignar una función de datos, Tableau Prep compara los valores prefijados definidos para la función de datos con los valores de su campo.Los valores que no coincidan se marcan con un signo de exclamación rojo.Puede filtrar su campo para ver solo los valores válidos o no válidos y tomar las medidas apropiadas para corregirlos.Una vez que haya asignado una función de datos a sus campos, puede utilizar la opción Agrupar valores para agrupar y combinar valores no válidos con valores válidos según la ortografía y la pronunciación.

**Nota:** a partir de la versión 2020.4.1, puede crear y editar flujos en Tableau Server y Tableau Cloud.El contenido de este tema se aplica a todas las plataformas, a menos que se especifique lo contrario.Para obtener más información acerca de la creación de flujos en la web, consulte [Tableau Prep en la web](https://help.tableau.com/current/server/es-es/prep_web_auth.htm) en la ayuda de Tableau Server.

## Asignar funciones de datos estándar a los datos

Asigne funciones de datos proporcionadas por Tableau Prep a su campo del mismo modo que asignaría un tipo de datos.La función de datos identifica lo que representan los valores de datos para que Tableau Prep pueda validar los valores automáticamente y resaltar los que no son válidos para esa función.

![Campos sin una función de datos aplicada.](/tableau/current/es-es/prep/es-es/Img/prep_roles3.png)

Por ejemplo, si tiene valores de campo referentes a datos geográficos, puede asignar la función de datos Ciudad y Tableau Prep comparará los valores del campo con un conjunto de valores de dominio conocidos para identificar valores que no coincidan.

**Nota**: cada campo se analiza de forma independiente, por lo que el valor de Ciudad "Portland" del estado "Washington" del país "EE. UU." podría no ser una combinación de ciudad y estado válida, pero no se identificará así porque es un nombre de ciudad válido.

Tableau Prep Builder admite las siguientes funciones de datos:

- Correo electrónico
- URL
- Funciones geográficas (en función de los datos geográficos actuales y son los mismos datos que los utilizados por Tableau Desktop)
    
    - Aeropuerto
    - Código de área (EE. UU.)
    - CBSA/MSA
    - Ciudad
    - Distrito electoral (EE. UU.)
    - País/región
    - Provincia/Municipio/Condado
    - NUTS Europa
    - CC. AA./Estado/Provincia/Dpto.
    - Código postal

> [!TIP]
> 
> **Consejo**: en la versión 2019.1.4 de Tableau Prep Builder y posteriores, y en la web, si asigna una función geográfica a un campo, puede utilizar esa función de datos para emparejar y agrupar valores con el valor estándar definido por su función de datos.Para obtener más información acerca de cómo agrupar valores mediante funciones de datos, consulte la sección [Limpiar datos y darles forma](https://help.tableau.com/current/prep/es-es/prep_clean.htm#Group_datarole).

Para asignar una función de datos a un campo, siga estos pasos:

1. En el panel Perfil, en el panel Resultados o en la cuadrícula de datos, haga clic en el tipo de datos del campo.
2. Seleccione la función de datos del campo.
    
    ![El menú de función de datos y el submenú geográfico.](/tableau/current/es-es/prep/es-es/Img/prep_datarolemenu.png)
    
    Tableau Prep compara los valores de datos del campo con valores de dominio o patrones conocidos (para el correo electrónico o la URL) para la función de datos que seleccione y marca todos los valores que no coincidan con un signo de exclamación rojo.
3. Haga clic en la flecha desplegable del campo y, en la sección Mostrar valores, seleccione una opción para que se muestren todos los valores o únicamente los valores que son válidos o no válidos para la función de datos.
    
    <table><tbody><tr><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_filterdataroles.png" alt="El menú Más opciones para mostrar solo funciones de datos válidas o no válidas."></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_invalidroles.png" alt="Datos de Prep sin una función de datos válida aplicada."></td></tr></tbody></table>
4. Utilice las opciones de limpieza del menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) del campo para corregir todos los valores que no sean válidos.Para obtener más información sobre cómo limpiar los valores de campo, consulte [Sobre las operaciones de limpieza](https://help.tableau.com/current/prep/es-es/prep_clean.htm#Edit).

## Crear funciones de datos personalizadas

> [!WARNING]
> 
> **Importante**: Las funciones de datos personalizados se retirarán de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2.

A partir de la versión 2019.3.1 de Tableau Prep Builder y en la web, puede crear sus propias funciones de datos personalizadas con los valores de campo de sus conjuntos de datos para crear un conjunto estándar de valores que usted u otros pueden utilizar para validar campos durante la limpieza de datos.Seleccione el campo que desea utilizar, aplique las operaciones de limpieza si es necesario y, a continuación, publíquelo en Tableau Server o en Tableau Cloud para usarlo en su flujo o compartir sus funciones de datos con otros.

Si crea funciones de datos personalizadas al editar flujos en la web, puede publicar esas funciones de datos personalizadas directamente en el servidor en el que ha iniciado sesión.

### Requisitos

- Puede crear funciones de datos personalizadas a partir de campos individuales en su conjunto de datos.La creación de funciones de datos personalizados a partir de una combinación de campos no es compatible.
- No se admite la publicación de funciones de datos en proyectos con permisos bloqueados.
- Puede crear funciones de datos personalizadas solo para campos asignados a un tipo de datos String y Number (whole).
- Cuando se crea una función de datos personalizada, Tableau Prep crea un paso de salida en el flujo que es específico para la publicación de la función de datos.
- La publicación de funciones de datos personalizadas en varios sitios del mismo flujo no es compatible.Si publica el flujo, debe publicar la función de datos personalizada en el mismo sitio o servidor donde se publica dicho flujo.
- Las funciones de datos personalizadas son específicas para el sitio, el servidor y el proyecto en el que se publican.Todos los usuarios con permisos para la ubicación pueden utilizar la función de datos personalizada, pero deben iniciar sesión en el sitio o servidor para seleccionarla o aplicarla.A las funciones de datos personalizadas se les asigna de forma predeterminada los permisos predeterminados para el grupo Todos los usuarios, en lugar de Ninguno.
- Las funciones de datos personalizadas no son específicas de la versión.Al aplicar una función de datos personalizada, se aplica la versión más reciente.
- Una vez publicado en Tableau Server o Tableau Cloud, un usuario con acceso al sitio, al servidor y al proyecto puede ver todas las funciones de datos en esa ubicación.
    - Los usuarios con los permisos adecuados pueden mover, eliminar o editar los permisos de las funciones de datos.
    - Los permisos que puede establecer y las acciones que puede realizar en una función de datos personalizada son similares a lo que puede hacer con un flujo.Para obtener más información, consulte [Administrar un flujo](https://help.tableau.com/current/server/es-es/prep_conductor_manage_flow.htm) y [Capacidades de permisos](https://help.tableau.com/current/server/es-es/permissions.htm#permission-capabilities) en la ayuda de Tableau Server.
- Para editar una función de datos, debe realizar los cambios en Tableau Prep Builder o en el flujo en la web y, a continuación, volver a publicar la función de datos con el mismo nombre para sobrescribirla.Este proceso es similar a la edición de una fuente de datos publicada.

### Crear una función de datos personalizada

1. En el panel Perfil, cuadrícula de datos o panel Resultados, seleccione el campo que desea usar para crear una función de datos personalizada.
2. Haga clic en Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) para el campo y seleccione Publicar como función de datos.
    
    ![Una tarjeta de perfil en un flujo de Tableau Prep que muestra el menú Más opciones con la opción Publicar como función de datos resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_custom_data_role.png)
3. Seleccione el servidor y el proyecto en el que desea publicar la función de datos.
    
    ![El panel de salida del flujo de Tableau Prep, donde selecciona el servidor y el proyecto donde desea publicar la función de datos.](/tableau/current/es-es/prep/es-es/Img/prep_custom_data_role3.png)
4. Haga clic en Ejecutar flujo para crear la función de datos.Una vez que el proceso de publicación haya finalizado con éxito, puede ver su función de datos en Tableau Server o en Tableau Cloud.El procesamiento de la función de datos puede llevar algún tiempo en función de la carga de su sitio Tableau Server o Tableau Cloud.Si su función de datos no está disponible de inmediato, espere unos minutos e intente seleccionarla de nuevo.
    
    ![Una función de datos personalizada para materiales de ladrillo que muestra los valores incluidos en la definición de la función de datos.](/tableau/current/es-es/prep/es-es/Img/prep_custom_data_role_server2.png)

### Aplicar una función de datos personalizada

1. En el panel Perfil, panel Resultados o en la cuadrícula de datos, haga clic en el tipo de datos del campo en el que quiera aplicar la función de datos personalizada.
2. Seleccione Personalizado y, a continuación, seleccione la función de datos que desea aplicar al campo.
    
    > [!IMPORTANT]
    > 
    > **Importante**: en Tableau Prep Builder, asegúrese de que ha iniciado sesión en el sitio o servidor donde se publicó la función de datos o no verá esta opción.
    
    ![Un menú desplegable que muestra tipos de datos, funciones de datos y un diccionario completo de materiales de ladrillo con 11 valores.](/tableau/current/es-es/prep/es-es/Img/prep_custom_data_role2.png)
    
    Tableau Prep compara los valores de datos del campo con valores de dominio conocidos para la función de datos que ha seleccionado y señala los valores que no coinciden con un signo de exclamación rojo.
    
    ![Una tarjeta de perfil en un flujo de Tableau Prep que muestra un signo de exclamación rojo junto a valores no válidos para una función de datos asignada.](/tableau/current/es-es/prep/es-es/Img/prep_custom_data_role_invalid.png)
3. Haga clic en la flecha desplegable del campo y, en la sección Mostrar valores, seleccione una opción para que se muestren todos los valores o únicamente los valores que son válidos o no válidos para la función de datos.
    
    ![Una tarjeta de perfil en un flujo de Tableau Prep que muestra la opción de menú No válido seleccionada para mostrar solo los valores que no son válidos para la función de datos.](/tableau/current/es-es/prep/es-es/Img/prep_custom_data_role_invalid2.png)
4. Utilice las opciones de limpieza del menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) del campo para corregir todos los valores que no sean válidos.Para obtener más información sobre cómo limpiar los valores de campo, consulte [Sobre las operaciones de limpieza](https://help.tableau.com/current/prep/es-es/prep_clean.htm#Edit).

### Ver y administrar funciones de datos personalizados

Puede ver y gestionar sus funciones de datos personalizadas publicadas en Tableau Server y Tableau Cloud.Puede ver todas las funciones de datos personalizadas publicadas en su sitio o servidor.Haga clic en Más acciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) en una función de datos seleccionada para moverla a un proyecto diferente, cambiar los permisos o eliminarla.

![La página Explorar que muestra un menú para ver y administrar sus funciones de datos personalizados publicados en Tableau Server y Tableau Cloud.](/tableau/current/es-es/prep/es-es/Img/prep_conductor_dataroles.png)

## Agrupar valores similares por la función de datos

**Nota**: en las versiones 2019.1.4 y 2019.2.1 de Tableau Prep Builder, esta opción se etiquetaba Coincidencias de la función de datos.

Si asigna una función de datos geográficos a un campo, puede utilizar los valores de la función de datos para agrupar y hacer coincidir los valores del campo de datos según la ortografía y la pronunciación para estandarizarlos.Puede utilizar Ortografía o Ortografía + Pronunciación para agrupar y hacer coincidir valores no válidos con valores válidos.

Estas opciones utilizan el valor estándar definido por la función de datos.Si el valor estándar no está en la muestra de su conjunto de datos, Tableau Prep lo añade automáticamente y lo marca como un valor que no está en el conjunto de datos original.Para obtener más información acerca de cómo asignar funciones de datos a los campos, consulte [Asignar funciones de datos estándar a los datos](#datarole).

Si desea usar funciones de datos para agrupar valores, lleve a cabo los siguientes pasos.

1. En el panel Perfil, en el panel Resultados o en la cuadrícula de datos, haga clic en el tipo de datos del campo.
2. Seleccione una de las siguientes funciones de datos para el campo:
    
    - Aeropuerto
    - Ciudad
    - País/región
    - Provincia/Municipio/Condado
    - CC. AA./Estado/Provincia/Dpto.
    
    A partir de la versión 2019.3.2 de Tableau Prep Builder y en la web, también puede seleccionar entre sus funciones de datos personalizadas.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th>Funciones de datos estándar (a partir de la versión 2019.1.4)</th><th>Funciones de datos personalizadas (a partir de la versión 2019.3.2)</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/es-es/Img/prep_datarolemenu.png" alt="El menú de función de datos y el submenú geográfico."></p></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_custom_data_role2.png" alt="Un menú desplegable que muestra tipos de datos, funciones de datos y un diccionario completo de materiales de ladrillo con 11 valores."></td></tr></tbody></table>
    
    Tableau Prep compara los valores de datos del campo con valores de dominio conocidos para la función de datos que ha seleccionado y señala los valores que no coinciden con un signo de exclamación rojo.
3. Haga clic en Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png), seleccione Agrupar valores (Agrupar y reemplazar en versiones anteriores) y, a continuación, seleccione una de las siguientes opciones:
    
    - Ortografía: compara valores no válidos con los valores válidos más cercanos que difieren añadiendo, eliminando o sustituyendo caracteres.
    - Pronunciación + Ortografía: compara los valores no válidos con los valores válidos más similares basándose en la ortografía y la pronunciación.
    
    ![El submenú Agrupar valores por muestra opciones para agrupar y hacer coincidir valores no válidos para la función de datos.](/tableau/current/es-es/prep/es-es/Img/prep_datarole_match3.png)
    
    También puede hacer clic en el icono Recomendaciones![El icono Sugerencias de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_suggestions_icon.png) en el campo para aplicar la recomendación a un grupo y reemplazar los valores no válidos por otros válidos.Esta opción utiliza la opción de Agrupar valores Pronunciación + ortografía.
    
    Tableau Prep compara los valores por ortografía u ortografía y pronunciación y, a continuación, agrupa valores similares bajo el valor estandarizado de la función de datos.Si el valor normalizado no se encuentra en el conjunto de datos, el valor se añade y se marca con un punto rojo.
    
    ![El cuadro de diálogo Agrupar valores por pronunciación y ortografía se utiliza para agrupar valores similares bajo el valor estandarizado para la función de datos.](/tableau/current/es-es/prep/es-es/Img/prep_datarole_match2.png)