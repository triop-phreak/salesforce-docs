---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29f2003a4269878f3a7a75cb0296dd3d704180b1a1c8ed1b8028a17abe0e3c84
title: Administrar reglas de enrutamiento
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/es-es/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 366edee2c854fffa4c268f7a45b9d487dc1a4c15ccc6ee65d14a9d46192db649
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Saltar al contenido principal](#main-content)

# Administrar reglas de enrutamiento

Las reglas de enrutamiento determinan qué grupo de Tableau Bridge gestiona el tráfico para dominios específicos y, opcionalmente, el proyecto de Tableau al que pertenece.

**Nota:** Las reglas de enrutamiento reemplazan la lista de admisión de red privada y proporcionan enrutamiento basado en dominios y proyectos.Las entradas existentes de la lista de admisión se convierten en reglas de enrutamiento **Permitir** asignadas a los mismos grupos, por lo que no tendrá que volver a crearlas.

## Requisitos previos

- Cree al menos una agrupación no predeterminada antes de crear una regla de tipo Permitir.
- Identifique los dominios de destino (por ejemplo, myco.com, \*.myco.com, 172.16.0.0).

**Nota:** No se admiten dominios propiedad de Tableau, como \*.tableau.com.

## Condiciones de la regla

Cada regla de enrutamiento consta de tres parámetros configurables:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Condición</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descripción</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Requerido.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tipo de regla</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Permitir</b> enruta el tráfico coincidente a un grupo específico.<b>Bloquear</b> impide que Bridge enrute el tráfico que coincida con la regla.A las reglas de bloqueo no se les asigna un grupo.Las reglas deben ser exclusivas.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sí</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dominio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">El nombre de dominio o la dirección IP a los que se aplica la regla.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sí</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Proyecto</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Uno o más proyectos de Tableau (incluidos los subproyectos anidados) a los que delimitar el ámbito de la regla.Si lo deja en blanco, la regla se aplica al dominio en todos los proyectos.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Opcional</p></td></tr></tbody></table>

**Nota**: Cada combinación de reglas debe ser única.Las condiciones en el nivel de proyecto solo se aplican a los recursos publicados desde Tableau Desktop o Tableau Prep.El contenido creado en la web se evalúa solo por dominio.

## Agrupaciones y reglas de enrutamiento

Las agrupaciones de Bridge distribuyen consultas en directo y actualizaciones de extracción entre los clientes de Bridge que tienen asignados.Las reglas de enrutamiento deciden a qué agrupación va una consulta determinada: cuando una consulta coincide con el dominio de una regla (y el proyecto, si se especifica), Bridge la enruta a la agrupación de esa regla en lugar de recurrir a la agrupación predeterminada.

**Nota**: Cree las agrupaciones de destino antes de configurar las reglas de enrutamiento.Una regla de **Permitir** requiere al menos una agrupación no predeterminada para recibir tráfico.

## Crear una regla de enrutamiento

1. Desde la página **Configuración** de su sitio, vaya a la sección **Reglas de enrutamiento**.
2. Haga clic en **\+ Añadir regla de enrutamiento**.
3. En **Tipo de regla**, seleccione **Permitir** o **Bloquear**.
4. En **Detalles de la regla**, escriba el dominio con el que coincide la regla en Dominio.
5. (Opcional) En **Proyecto**, seleccione uno o más proyectos para el alcance de la regla.Utilice el cuadro de búsqueda o expanda un proyecto y seleccione subproyectos o carpetas específicos.
    
    Para aplicar la regla al dominio independientemente del proyecto, deje **Proyecto** en blanco.
6. Si seleccionó **Permitir**, seleccione el **Agrupación** que gestiona el tráfico coincidente.
7. Haga clic en **Guardar**.

Si una nueva regla duplica una existente, no se guardará.Aparece un icono de advertencia en la regla hasta que sea única.

![](/tableau/current/es-es/online/es-es/Img/routing_rule_441x449.png)

**Nota:** Actualmente, las condiciones basadas en proyectos solo se aplican a los recursos conectados a Bridge publicados desde Tableau Desktop o Prep.El contenido publicado a través de la creación web solo se puede filtrar por dominio, ya que la información del proyecto no está disponible para los recursos creados en la web en el momento en que se evalúa una regla.

## Editar una regla de enrutamiento

1.En la tabla **Reglas de enrutamiento**, busque la regla que desea cambiar.

2.En la columna **Acciones**, haga clic en el icono de edición.

3.Actualice el tipo de regla, el dominio, la selección de proyectos o la agrupación y, a continuación, haga clic en **Guardar**.

Si la regla editada duplica una existente, no podrá guardarla.El icono de advertencia permanece hasta que haga que la regla sea única.

## Eliminar una regla de enrutamiento

En la columna **Acciones**, haga clic en el icono Eliminar situado junto a la regla.No puede restaurar las reglas eliminadas.El tráfico sigue automáticamente la siguiente regla coincidente o se enruta a la agrupación predeterminada.

**Nota:** Las reglas de bloqueo se aplican en todo el sitio.No es posible bloquear un dominio solo para un subconjunto de proyectos.

## Ver y organizar sus reglas de enrutamiento

Utilice el menú desplegable **Ver por** situado sobre la tabla de reglas de enrutamiento para agrupar las reglas de forma diferente.Agrupar reglas por:

- **Reglas de enrutamiento:** Muestra una fila por regla y es la vista predeterminada.
- **Dominios:** Agrupa las reglas por dominio y muestra el número de reglas de cada dominio y un atajo para añadir otra regla a ese dominio.
- **Agrupaciones:** Agrupa las reglas por la agrupación a la que enrutan.
- **Tipo de regla:** Agrupa las reglas por **Permitir** o **Bloquear**.

Si una regla incluye más de un proyecto, haga clic en el icono ⓘ junto a la regla para ver la lista completa de proyectos (y subproyectos) a los que se aplica.Un icono de advertencia en la columna **Estado** indica que la regla necesita atención.Por ejemplo, aparece un icono de advertencia si un proyecto al que hace referencia la regla se ha eliminado de su sitio.Edite la regla y luego actualice o elimine el proyecto afectado.

## Migración desde la lista de admisión de la red privada

Las reglas de enrutamiento reemplazan a la lista de admisión de dominios de la red privada. Si utilizó la lista de admisión para asignar dominios a agrupaciones, sus entradas existentes se convierten automáticamente en reglas de enrutamiento **Permitir** que apuntan a las mismas agrupaciones.No necesita volver a crear las entradas.

La **Agrupación predeterminada** permanece disponible después de la migración por motivos de compatibilidad con versiones anteriores, pero ya no es la forma recomendada de gestionar el enrutamiento.Para tener más control, cree agrupaciones dedicadas y use reglas de enrutamiento para asignarlas a dominios y, opcionalmente, a proyectos.

## Cómo se determina el enrutamiento basado en proyectos

Cuando una regla de enrutamiento incluye una condición de proyecto, Bridge evalúa el proyecto que contiene la fuente de datos o la conexión virtual consultada.Bridge no evalúa el proyecto que contiene el libro de trabajo o el flujo que consume la conexión.En la mayoría de los casos, los proyectos son los mismos.Difieren cuando, por ejemplo, una fuente de datos pertenece a un proyecto, pero la usan libros de trabajo de otros proyectos.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Tipo de contenido</td><td style="font-weight: bold;">Proyecto utilizado para enrutar</td></tr><tr><td>Actualización de extracción de fuentes de datos publicadas (PDS) o conexiones virtuales (VConns)</td><td>Proyecto de PDS o VConn</td></tr><tr><td>Libro de trabajo con una conexión en tiempo real a un PDS</td><td>Proyecto de PDS</td></tr><tr><td>Libro de trabajo en VConn (en directo)</td><td>Proyecto de VConn</td></tr><tr><td>Libro de trabajo → base de datos directa / archivo (EDS)</td><td>Proyecto de libro de trabajo</td></tr><tr><td>Flujo en PDS (en directo)</td><td>Proyecto de PDS</td></tr><tr><td>Flujo en VConn (en directo)</td><td>Proyecto de VConn</td></tr><tr><td>Flujo → BD directa / archivo</td><td>Proyecto de flujo</td></tr><tr><td>PDS con una conexión en tiempo real a una VConn</td><td>Proyecto de VConn</td></tr><tr><td>Fuente de datos componible (no en el MVP) - PDS2 sobre PDS1 (en tiempo real)</td><td>Proyecto PDS1</td></tr><tr><td>Libro de trabajo en DS componible (PDS2 en PDS1 Live)</td><td>Proyecto PDS1</td></tr><tr><td>Flujo en Composable DS</td><td>No es compatible</td></tr></tbody></table>

## Impacto en las fuentes de datos compartidas

Si una fuente de datos de un proyecto compartido o central (por ejemplo, “BITeam”) se utiliza en libros de trabajo de un proyecto de otro departamento (por ejemplo, “Finanzas”), las consultas a esa fuente de datos se enrutan en función del proyecto del libro de trabajo compartido.Para enrutar consultas de diferentes departamentos a diferentes grupos, publique una copia de la fuente de datos en el proyecto de cada departamento en lugar de compartir una sola fuente de datos entre proyectos.

## Limitaciones

- Las reglas de enrutamiento no admiten fuentes de datos componibles.El comportamiento de enrutamiento de un libro de trabajo creado a partir de una fuente de datos componible no está definido.
- Para el contenido creado en la web, las reglas de enrutamiento solo coinciden por dominio.Las condiciones basadas en proyectos no están disponibles.(consulte la [nota](#Note:)).
- La edición masiva de varias reglas de enrutamiento a la vez no se admite actualmente.Por ejemplo, cambiar el dominio o la agrupación en varias reglas simultáneamente.