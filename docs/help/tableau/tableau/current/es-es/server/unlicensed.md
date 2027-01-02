---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62d486d3842f3391eebc90f6412b7f611c02075a29d7d26a47ead2fc66eed42c
title: Solucionar problemas relacionados con las licencias
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/unlicensed.md
canonical_url: https://help.tableau.com/current/server/es-es/unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bd84494512b3539b14a94e8ea9b009e8d88e1fd543587d5dc13d757b82cbde9
description: Troubleshoot Tableau Server licensing issues.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas relacionados con las licencias

Este tema contiene instrucciones para solucionar problemas relacionados con las licencias de Tableau Server.

## Error de clave de producto con servidores proxy de reenvío

Si el equipo en el que está ejecutando Tableau Server está configurado para conectarse a Internet mediante un proxy de reenvío, siga el procedimiento del apartado [Configurar operaciones de clave de producto con proxy de reenvío](https://help.tableau.com/current/server/es-es/activate_proxy.htm) antes de intentar activar, actualizar o desactivar claves de producto.

## Administrar un servidor sin licencia

Tableau ofrece dos modelos de licencia: basada en los roles y basada en los núcleos.Para obtener más información sobre las licencias basadas en roles y las licencias basadas en núcleos, consulte [Información general sobre licencias](https://help.tableau.com/current/server/es-es/license_server_overview.htm).

Las licencias basadas en roles requieren que cada cuenta de usuario activa esté cubierta por una licencia. Las licencias basadas en roles tienen una capacidad definida o permiten un número de usuarios definido.A cada usuario se le asigna un nombre de usuario único en el servidor y se requiere su identificación al conectarse al servidor.

La licencia basado en núcleos no tiene limitaciones en la cantidad de cuentas de usuario del sistema, pero sí restringe el número máximo de núcleos de procesadores que Tableau Server puede usar.Puede instalar Tableau Server en una o varias máquinas para crear un clúster, con la restricción de que el número total de núcleos de todas las máquinas no sobrepase el número de núcleos para los que tiene una licencia y que todos los núcleos disponibles de una máquina en concreto estén cubiertos por la licencia.

### Servidor basado en roles sin licencia

El motivo más común para que un servidor que tiene licencia basada en roles quede sin licencia es una clave de producto expirada o un contrato de mantenimiento expirado.

### Servidor basado en núcleos sin licencia

Un servidor basado en núcleos puede quedarse sin licencia por varios motivos; por ejemplo, debido a una clave de producto que haya expirado o si los nodos de Tableau Server que ejecutan procesos con licencia no pueden ponerse en contacto con el nodo de Tableau Server que ejecuta el servicio Administrador de licencias.Para obtener más información sobre los procesos relacionados con las licencias, consulte [Procesos de Tableau Server](https://help.tableau.com/current/server/es-es/processes.htm).

Cuando el servidor no tiene licencia no puede iniciar o administrar el servidor.Sin embargo, puede administrar sus licencias mediante el comando de [tsm licenses](https://help.tableau.com/current/server/es-es/cli_licenses_tsm.htm).

### Administrador de servidor sin licencia

Todos los administradores de Tableau Server requieren una licencia de usuario.Los administradores de Tableau Server siempre consumirán el rol más alto disponible.Si se activa una clave de producto Creator, los administradores de Tableau Server asumirán este rol.Si el rol más alto disponible en Tableau Server es un Explorer, el Administrador del servidor asumirá el rol Explorer.Si se agregan licencias de Creator al servidor, las cuentas de administrador de servidor existentes que utilicen licencias de Explorer se convertirán automáticamente para usar licencias de Creator.

Las cuentas de administrador de TSM no requieren licencias.

Si la licencia que utiliza el administrador del servidor caduca, la cuenta quedará sin licencia y no podrá iniciar sesión.

Verifique la fecha de caducidad de las licencias de los administradores del servidor:

- Ejecute [tsm licenses list](https://help.tableau.com/current/server/es-es/cli_licenses_tsm.htm#TSMLicenseList).
- Compare la fecha con la que aparece en el [Portal del cliente de Tableau](http://customer.tableausoftware.com/).
- Si el portal no muestra la fecha que usted espera, póngase en contacto el equipo de [Éxito de los clientes](https://www.tableau.com/es-es/support/customer-success).
- Para renovar su licencia, visite la página web de [Renovación de Tableau](https://www.tableau.com/es-es/support/renew).
- Ejecute el comando [tsm licenses activate](http://onlinehelp.tableau.com/current/server-linux/es-es/cli_licenses_tsm.htm#TSMActivate) para activar una nueva licencia en las cuentas de administrador.

Si la fecha de TSM coincide con la fecha del portal y la siguiente operación de actualización falla, póngase en contacto con el [Servicio de asistencia de Tableau](https://www.tableau.com/es-es/support).

Si la licencia de su cuenta de administrador ha caducado o caducará pronto, deberá activar una nueva licencia en la cuenta.Como alternativa, puede anular la licencia de un usuario que no sea administrador para liberar una licencia de la cuenta de administrador del servidor.

Si un administrador de Tableau Server utiliza Creator, Explorer o Viewer y esta caduca, usará otra licencia del mismo tipo, en caso de haber una disponible.Si no hay asientos de licencia disponibles, el usuario quedará "sin licencia".

**Importante:** No reinicie Tableau Server hasta que haya activado una nueva licencia o transferido un rol en el sitio de la cuenta de administrador del servidor.

## Solucionar problemas relacionados con las licencias basadas en roles

En esta sección se proporciona información sobre cómo resolver problemas que se pueden producir al añadir las licencias basadas en roles Viewer, Explorer y Creator a Tableau Server o Tableau Cloud, o en el momento en que caducan estas licencias.El tipo de licencia disponible superior es Creator, seguido de Explorer y de Viewer.Para obtener más información sobre las licencias basadas en roles, consulte [Información general sobre licencias](https://help.tableau.com/current/server/es-es/license_server_overview.htm).

### Un usuario o un administrador se queda sin licencia porque esta ha caducado

Para que los usuarios no se queden sin licencia inesperadamente o para que no tengan que cambiar de rol en el sitio, siempre debe seguir uno de estos pasos antes de que caduque la licencia que están utilizando:

- Renovar y activar una licencia de sustitución.Si un usuario ocupa una licencia Creator, Explorer o Viewer (Observador) y esta caduca, usará otra licencia del mismo tiempo, en caso de haber una disponible.
- Modificar el rol en el sitio de dichos usuarios para que puedan utilizar una licencia que no vaya a caducar próximamente.

Para obtener información sobre cómo modificar los roles de sitio para requerir otra licencia, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/server/es-es/users_site_roles.htm).

La reasignación de licencias nuevas para los usuarios se rige por esta lógica:

- Cuando un administrador de servidor ocupa una licencia Creator y esta caduca (sin que haya ninguna licencia de sustitución disponible), se le reasignará una licencia Explorer en el caso de que haya licencias Explorer disponibles.Esta reasignación de licencias tiene lugar por orden de inicio de sesión más reciente.Los administradores de servidor desplazan a otros usuarios que puedan estar utilizando una licencia Explorer.Si no hay ninguna licencia Creator o Explorer disponible, el administrador de servidor se quedará sin licencia.
- Cuando un usuario que no es administrador de servidor ocupa una licencia Creator y esta caduca (sin que haya ninguna licencia de sustitución disponible), el usuario se queda sin licencia.Para evitar que esto suceda, modifique el rol en el sitio de estos usuarios antes de que caduque la licencia.Esto es importante sobre todo para los usuarios que tienen el rol en el sitio Administrador de sitio Creator, los cuales deben pasarse al rol en el sitio Administrador de sitio Explorer antes de que su licencia Creator caduque para no perder las funcionalidades de Administrador de sitio.
- Cuando un usuario que no es administrador de servidor ocupa una licencia Explorer o Viewer y esta caduca (sin que haya ninguna licencia de sustitución disponible), pasará a tener un tipo de licencia superior, en el caso de que haya licencias disponibles de dicho tipo.En concreto, cuando una licencia caduca sucede lo siguiente:
    - Los usuarios que ocupan una licencia Explorer pasarán a tener una licencia Creator, en el caso de que esté disponible (sin cambios en el rol en el sitio).
    - Los usuarios que ocupan una licencia Viewer pasarán a tener una licencia Explorer, en el caso de que esté disponible.Si no hay ninguna licencia Explorer disponible, estos usuarios pasarán a tener una licencia Creator, en el caso de que esté disponible (sin cambios en el rol en el sitio).
    - Si no hay ningún tipo de licencia superior disponible, estos usuarios pasarán a estar sin licencia.

Se reasigna una licencia nueva a los usuarios, como se ha descrito antes, por orden de inicio de sesión más reciente. Los tipos de licencia inferiores se reasignan primero (en primer lugar Viewer, luego Explorer y, por último, Creator).

Por ejemplo: caducan las licencias de dos usuarios con la licencia Viewer (Observador), un usuario con la licencia Creator y dos administradores del servidor con la licencia Creator.Hay cuatro licencias Explorer vigentes disponibles para ellos.En esta situación, se produce lo siguiente en el orden indicado a continuación:

1. Al usuario que tiene una licencia Viewer (Observador) y que fue el último en iniciar sesión se le reasigna una licencia Explorer.
2. Al segundo usuario que tiene una licencia Viewer (Observador) se le reasigna una licencia Explorer.
3. Al usuario administrador de servidor con la licencia Creator que fuera el último en iniciar sesión se le reasigna una licencia Explorer y, después, al segundo administrador de servidor con licencia Creator se le reasigna la licencia Explorer restante.
4. El usuario con la licencia Creator se queda sin licencia.

### El rol en el sitio Administrador de servidor no se modifica al utilizar una licencia Creator

Los administradores de servidor reciben funcionalidades de Creator si hay licencias Creator disponibles en Tableau Server, sin que se efectúen cambios en el nombre de su rol en el sitio.El resto de los usuarios de Tableau Server y Tableau Cloud reciben licencias Creator únicamente si les asigna un rol en el sitio en cuyo nombre figure Creator.

### Las licencias no están disponibles de forma inmediata

Al añadir a Tableau Server una licencia basada en roles, esta pasará a estar disponible para todos los usuarios cuando se reinicie Tableau Server.

### Un usuario que tiene una licencia Viewer no puede abrir los libros de trabajo de Tableau Server o Tableau Cloud desde Tableau Desktop

Un usuario que tiene una licencia Viewer y una licencia independiente de Tableau Desktop no podrá abrir los libros de trabajo de Tableau Server o Tableau Cloud desde Tableau Desktop.Para abrir libros de trabajo usando Tableau Desktop, el usuario necesitará una licencia Explorer o Creator en Tableau Server o Tableau Cloud.