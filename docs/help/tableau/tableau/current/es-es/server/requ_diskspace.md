---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b843a8c76274b49853d12948fe1bdebf433517a9b001d746a7e24e92badc32d6
title: Requisitos de disco
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/es-es/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 118310c7d57d63f8422ccd3a6959546c5d77f51b2940b5d049adb95892cc62ab
description: Understand disk space requirements for Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Requisitos de espacio en disco

En general, al estimar la cantidad de espacio en disco adicional que asignar a Tableau Server para un uso diario, debe tener en cuenta si las extracciones se publicarán o no en Tableau Server, y el número de libros de trabajo que espera publicar en Tableau Server. Si cree que va a usar extracciones, Tableau recomienda empezar por unos pocos cientos de gigabytes (GB). Si cree que no va a usar extracciones, podría requerir únicamente alrededor de 50 GB para sus necesidades de uso. Para configurar alertas de espacio en disco, consulte [Configurar notificaciones de eventos del servidor](https://help.tableau.com/current/server/es-es/email.htm#drive-space).

¿Busca Tableau Server en Linux? Consulte [Requisitos de espacio en disco](https://help.tableau.com/current/server-linux/es-es/requ_diskspace.htm).

Es fundamental que Tableau Server tenga suficiente espacio en el disco. Si se queda sin espacio en el disco en cualquier nodo de una instalación de Tableau Server, puede experimentar un rendimiento errático, lo que incluye no poder acceder a Tableau Server o a la interfaz de usuario web de TSM. Para ver los pasos de solución de problemas, consulte [Solucionar problemas con el uso del espacio en disco en los nodos de Tableau Server](https://help.tableau.com/current/server/es-es/trouble_disk_space.htm) en la base de conocimiento de Tableau.

Estos son los factores que afectan a los requisitos de espacio en disco y en los que puede optar por instalar Tableau Server:

## Tamaño de la unidad y tipo de partición

El tipo de partición que se utiliza en la unidad de Tableau Server puede afectar a la cantidad de espacio disponible para la instalación de Tableau Server.

- Las particiones Master Boot Record (MBR) admiten particiones y discos duros de hasta 2 terabytes (2 T) y se pueden utilizar en unidades de arranque.
- Las particiones de tabla de particiones GUID (GPT) admiten particiones y discos duros de hasta 18 exabytes de tamaño, pero no se pueden usar en unidades de arranque. Estas son una buena opción al instalar Tableau Server en una unidad adicional, ya que proporcionan mucho espacio en disco, lo que permite a las empresas adaptar su espacio con el tiempo.

## Publicación de extracciones en Tableau Server

Tenga en cuenta el número de extracciones que se publicarán en Tableau Server y el tamaño de cada extracción. Averigüe sus requisitos publicando varias extracciones en Tableau Server y comprobando el espacio en disco utilizado. Puede usar esta cantidad de espacio en disco para estimar cuántas extracciones se publicarán en Tableau Server a lo largo del tiempo y cómo aumentará el tamaño de cada extracción existente.

## Actualización de extracciones

Tenga en cuenta el espacio requerido por el directorio temporal durante una actualización de extracción. El directorio temporal, que es la ubicación donde se almacena una extracción durante una actualización, podría requerir hasta tres veces el tamaño del archivo final de la extracción.

## Creación de muchos libros de trabajo

Si utiliza libros de trabajo, tenga en cuenta el número de libros de trabajo que se publicarán en Tableau Server. Los libros de trabajo individuales suelen ocupar poco espacio en disco. Sin embargo, si cree que va a publicar miles de libros de trabajo, sería recomendable asignar espacio en disco adicional para estos libros de trabajo.

## Registro

Para ayudar en las tareas diarias de administración y solución de problemas, Tableau Server crea archivos de registro como parte de sus operaciones habituales. En función del nivel de registro que se configure, podría verse afectado el espacio en disco necesario en el equipo de Tableau Server.

## Procesos de copia de seguridad y restauración

El espacio de disco libre necesario para crear una copia de seguridad varía en función de la cantidad de datos en los servicios de repositorio y almacenamiento de archivos de Tableau Server y su colocación con el servicio tabadmincontroller. Mientras se realizan las copias de seguridad, las tareas de limpieza de extractos antiguos en segundo plano se detienen temporalmente. Esto significa que, mientras se realiza la copia de seguridad, las actualizaciones de extracción dejarán archivos adicionales en su lugar, lo que aumenta el espacio de uso en el disco. Si la copia de seguridad tarda mucho tiempo, o si su organización utiliza muchos extractos que se actualizan con regularidad, esto puede dar lugar a una cantidad significativa de espacio de uso temporal en el disco. Estos archivos temporales se eliminarán una vez finalizada la copia de seguridad.

En la siguiente tabla se enumeran los requisitos de espacio en disco para las copias de seguridad en función de si el nodo alberga el repositorio, el almacén de archivos, el controlador o alguna combinación de ellos. En entornos de varios nodos de Tableau Server, debe estimar el espacio en disco necesario en cada nodo.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>Repositorio</th><th>Almacén de archivos</th><th>Controlador</th><th>Espacio en disco requerido</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3 veces los datos del repositorio + 250&nbsp;MB</p><p>Para obtener una estimación de los datos del repositorio, compruebe el tamaño del directorio <code>&lt;data directory&gt;/pgsql/data/base</code>.</p><p>Para obtener el tamaño exacto de los datos del repositorio, abra el archivo de copia de seguridad y utilice el tamaño del archivo workgroup.pg_dump.</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td>&nbsp;</td><td><p>1,5 veces los datos del almacén de archivos</p><p>Para obtener una estimación de los datos del almacén de archivos (extractos, flujos, etc.), compruebe el tamaño del directorio <code>&lt;data directory&gt;/dataengine</code>.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td>3 veces los datos del repositorio + 250 MB+ 2,5 veces los datos del almacén de archivos</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td>&nbsp;</td><td>3 veces los datos del repositorio + 250 MB+ 1,5 veces los datos del almacén de archivos</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td>3 veces los datos del repositorio + 250 MB+ 1,5 veces los datos del almacén de archivos</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td>3 veces los datos del repositorio + 250 MB+ 2,5 veces los datos del almacén de archivos</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td>3 veces los datos del repositorio + 250 MB+ 1,5 veces los datos del almacén de archivos</td></tr></tbody></table>

#### Requisitos para la restauración del espacio en disco

Debe disponer de suficiente espacio en el disco para que los procesos de restauración de la base de datos se ejecuten correctamente.

Para restaurar Tableau Server:

- En los nodos del controlador, necesita espacio libre igual al menos al tamaño del archivo de copia de seguridad.
- En los nodos del repositorio, necesita espacio libre igual al menos al triple del tamaño de los datos del repositorio en el archivo de copia de seguridad, además de 250 MB, más el tamaño del directorio de datos pgsql.
- En los nodos de almacenamiento de archivos, necesita espacio libre igual al menos al doble del tamaño de la carpeta del motor de datos en el archivo de copia de seguridad.

## Exportación e importación de sitios

Las exportaciones e importaciones de sitios requieren un espacio en disco adecuado, al igual que los procesos de copia de seguridad y restauración. Como mínimo, debe disponer de espacio suficiente para el archivo exportado. Puede utilizar los requisitos de copia de seguridad y restauración como guía para la cantidad de espacio en disco necesario al realizar exportaciones e importaciones de sitios.

El archivo exportado se genera en el directorio definido en la variable de TSM `basefilepath.site_export.exports`. Para obtener más información, consulte [tsm sites export](https://help.tableau.com/current/server/es-es/cli_sites_tsm.htm#TSMExport).

Para obtener más información sobre las rutas de archivo y cómo cambiarlas, consulte [tsm File Paths](https://help.tableau.com/current/server/es-es/cli_default_filepaths_tsm.htm).