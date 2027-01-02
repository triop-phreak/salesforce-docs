---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7e1a80fd1ee466a0f778839e5725d37029261a32997565039417280326db839
title: Comprobar los permisos del registro
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/runas_confirm_modify.md
canonical_url: https://help.tableau.com/current/server/es-es/runas_confirm_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 559a8ba1e5f409a0d45d446260444e350d6e4a08376cfdc7cb9817694a995840
description: Verify and set registry permissions for the Run As service account.
---
[Saltar al contenido principal](#main-content)

# Comprobar los permisos del registro

La cuenta bajo la cual se ejecuta el servicio Tableau Server necesita permiso modificar el registro en la máquina local.

En un clúster de varios nodos, los permisos del Registro solo se conceden en el nodo de TSM del clúster.

Al actualizar la cuenta Ejecutar como servicio, TSM configurará los permisos del Registro en el equipo de Tableau para la cuenta especificada. Es poco probable que tenga que aplicar estos permisos manualmente.

Compruebe si se han concedido los permisos correspondientes a la cuenta Ejecutar como servicio en la rama del Registro `HKEY_LOCAL_MACHINE\Software\Tableau`. Si la cuenta que ha especificado para Ejecutar como servicio es miembro del grupo administrativo local o del grupo de seguridad de administradores de dominio, no se mostrará en la página Permisos.

## Permisos

TSM concederá permiso de lectura y los siguientes permisos especiales a estas ramas:

- Consultar valor
- Establecer valor
- Crear subclave
- Enumerar subclaves
- Notificar
- Escribir DAC
- Escribir propietario
- Leer control

Para ver o editar los permisos en los directorios del registro:

1. Abra el editor del registro escribiendo `regedit` en Ejecutar de Windows y haciendo clic en **Aceptar**.
2. En el editor del registro, vaya al directorio donde quiere ver o editar permisos. Haga clic con el botón derecho en el directorio y luego haga clic en **Permisos...**.
3. En Permisos, dentro de la pestaña Seguridad, seleccione la cuenta Ejecutar como servicio y luego haga clic en **Avanzada**.  
    Si va a añadir la cuenta Ejecutar como servicio, haga clic en **Añadir** y siga el proceso de Windows para añadir una cuenta de usuario en la pestaña Seguridad. Después de añadir la cuenta, seleccione la cuenta Ejecutar como servicio y haga clic en **Avanzada**
4. En Configuración de seguridad avanzada, en la pestaña Permisos, seleccione la cuenta Ejecutar como servicio y luego haga clic en **Editar**.
5. En la entrada Permisos, en Permisos básicos, compruebe que las opciones **Lectura** y **Permisos especiales** estén seleccionadas. Compruebe que **Aplicar estos permisos solo a los objetos o contenedores que haya en este contenedor** no esté seleccionado.
6. Para ver o editar permisos especiales, haga clic en **Mostrar permisos avanzados**.
7. En Permisos avanzados, compruebe que los permisos que aparecen al principio de este tema estén seleccionados. Compruebe que **Aplicar estos permisos solo a los objetos o contenedores que haya en este contenedor** no esté seleccionado.
8. Si ha establecido permisos nuevos, haga clic en **Aceptar** en todas las ventanas para finalizar. Si ha visto los permisos pero no ha editado nada, haga clic en **Cancelar** para cerrar todas las ventanas.