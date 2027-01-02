---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3b9c5aba85c954b3708ee18dfa2e8bee8223c736eb9ec2f5ebff8d2a19eeac5
title: Administración de licencias de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_license_management.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_license_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 594226b4717930df3502f7c7782a894ddac83bc20f86bc7042b2d915003ba642
description: Blueprint guidance on managing role-based Tableau licenses, including LBLM and grant role on sign-in.
---
[Saltar al contenido principal](#main-content)

# Administración de licencias de Tableau

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Después de comprar licencias basadas en usuarios, debe administrarlas según los procesos relacionados con las licencias de software de la organización. Estos incluyen asignar nuevos usuarios de Tableau, cambiar los niveles de las licencias a medida que aumentan las habilidades de análisis y recuperar las licencias disponibles cuando un usuario abandona la empresa. La administración de licencias basada en inicio de sesión y la asignación de roles en el inicio de sesión están disponibles en Tableau Server y Tableau Cloud.

Con el [modelo de licencias basado en núcleos](https://help.tableau.com/current/server/es-es/license_product_keys.htm#corebased-license-model), no hay usuarios Creator que puedan aprovechar la administración de licencias basada en el inicio de sesión (LBLM). Combinar licencias basadas en roles con una licencia basada en núcleos permitirá a los usuarios Creator designados activar Tableau Desktop y Tableau Prep al iniciar sesión en un servidor (LBLM). Comuníquese con su representante de ventas de Tableau para usar el modelo de licencias basadas en núcleos.

## Administración de licencias basada en inicio de sesión

La administración de licencias basada en inicio de sesión ayuda a administrar licencias para usuarios con roles de Creator en Tableau Server y Tableau Cloud. Los usuarios con funciones de Explorer o Viewer no pueden utilizar esta funcionalidad. Si usa las suscripciones basadas en roles con Tableau Server o Tableau Cloud, puede simplificar la administración de licencias mediante la administración de licencias basada en inicio de sesión para eliminar las claves de producto distintas de Tableau Desktop y Tableau Prep Builder. Solo necesita administrar una o varias claves de producto para el Tableau Server local. En el caso de Tableau Cloud, no necesita administrar ninguna clave de producto. Si desea obtener más información, consulte Administración de licencias basada en inicio de sesión ([Tableau Server](https://help.tableau.com/current/server/es-es/license_lblm.htm) | [Tableau Cloud](https://help.tableau.com/current/online/es-es/license_lblm.htm)).

Nota: La administración de licencias basada en inicio de sesión es la opción de administración de licencias y activación predeterminada en Tableau Cloud. En el caso de que se utilice Tableau Desktop con Tableau Server en un entorno alojado en las instalaciones físicas, se requiere una clave de producto especial habilitada para la administración de licencias basada en inicio de sesión. Si Tableau Server no está habilitado para la administración de licencias basada en inicio de sesión, comuníquese con su representante de ventas de Tableau para obtener una clave de producto especial habilitada para la administración de licencias basada en inicio de sesión.

## Asignación de roles en el inicio de sesión

A partir de la versión 2020.3, la asignación de roles en el inicio de sesión permite a un administrador agregar a todas las personas de una organización a un sitio determinado rápidamente sin necesidad de conocer o asignar el rol adecuado (Creator, Explorer, Viewer). En cambio, se asigna un rol mínimo al grupo al que pertenece el usuario. Esos miembros del grupo no tendrán licencia hasta tanto inicien sesión, y se les asignará el rol mínimo cuando accedan hasta que se complete el cupo. Para obtener más información, consulte Conceder licencias al iniciar sesión ([Tableau Server](https://help.tableau.com/current/server/es-es/grant_role.htm) | [Tableau Cloud](https://help.tableau.com/current/online/es-es/grant_role.htm))

La asignación de roles en el inicio de sesión incluye los siguientes beneficios:

- Permite agregar a todos los posibles usuarios de una organización rápidamente.
- Elimina para los usuarios la necesidad de solicitar una licencia. Esto resuelve los cuellos de botella potenciales para los administradores.
- Solo se otorgarán las licencias de aquellos miembros de la empresa que efectivamente las activen mediante el inicio de sesión.
- Es compatible con grupos nuevos y existentes.
- Se ahorra tiempo, ya que no es necesario asignar de a una licencia a la vez.
- Se produce una sinergia con la administración de licencias basada en inicio de sesión para simplificar la administración de licencias Creator.
- Facilita la transición del modelo de asignación de licencias tradicional o principal a las licencias basadas en usuarios.

PRÁCTICAS RECOMENDADAS:

- Realice los cambios en las licencias antes de habilitar la opción de asignación de roles en el inicio de sesión, por ejemplo, desactivar las licencias de aquellos usuarios que nunca iniciaron sesión. Los roles en el sitio de los usuarios existentes no cambiarán cuando se habilite esta funcionalidad (solo cuando inicien sesión). Una vez habilitados, los miembros de un grupo no se pueden “degradar” a un rol inferior (esto incluye quitarles la licencia) sin eliminarlos primero del grupo de usuarios.
- Los usuarios que reciben suscripciones deben conservar la licencia. Si hay usuarios con suscripciones a los dashboards de Tableau, pero que no inician sesión en Tableau, esta funcionalidad hará que sus suscripciones dejen de funcionar. Recomendamos mantener las licencias de estas personas (podría ser el jefe de su jefe) para que puedan recibir los datos que necesitan, incluso aunque nunca inicien sesión o lo hagan con muy poca frecuencia.
- Habilite el acceso para todos. Si está comenzando a usar Tableau, recomendamos incorporar a todos los posibles usuarios de Tableau como usuarios sin licencia. De este modo, cualquier usuario tendrá acceso instantáneo. Al mismo tiempo, se optimiza el uso. Para supervisar la adopción, observe la membresía del grupo y aumente las licencias a medida que sea necesario.