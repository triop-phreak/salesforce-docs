---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5a5ff99684eb6bc245cd6b960dbb45eb29c4976c67cdf6572fd07f215c18e67
title: Probar la seguridad a nivel de fila con Previsualizar como usuario
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/current/online/es-es/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 117dc2313ce47a9fb03f8dd84786c91bfeb5453311dbcb4677f886000e230dba
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Probar la seguridad a nivel de fila con Previsualizar como usuario

Utilice Previsualizar como usuario para probar la directiva de datos. Puede ver los datos como los ve el usuario y asegurarse de que la seguridad a nivel de fila funcione como se esperaba. Esto ayuda cuando la directiva de datos le impide ver las filas en la tabla (por ejemplo, si solo los vendedores pueden ver las filas y usted no es un vendedor).

Para obtener una vista previa de los datos cuando se aplica la directiva de datos:

1. Seleccione una tabla.
2. En la sección Detalles de la tabla, seleccione la casilla de verificación Con directiva aplicada.
3. Haga clic en Previsualizar como usuario y seleccione un grupo (opcional) y un usuario.
4. Compruebe que la directiva muestra los datos correctos para ese usuario en los detalles de la tabla.
5. Repita el proceso para otros usuarios según sea necesario.

> [!TIP]
> 
> **Sugerencia:** En Detalles de la tabla, haga clic en![Icono de panel que muestra el rango de valores en una columna para una directiva de datos.](/tableau/current/es-es/online/es-es/Img/ipa_Panes_show_16px_medium.png) para mostrar el rango de valores de una columna, incluidos los valores que se muestran y los que filtra la directiva de datos. Seleccione una o dos columnas que sean buenos indicadores de que la directiva filtra correctamente los datos.

## ¿Quién puede hacer esto?

Para probar una conexión virtual, debe

- tener credenciales para la base de datos a la que se conecta la conexión virtual, y
- ser administrador del sitio o del servidor, o tener una licencia Creator.

## Siguiente paso

Después de probar la directiva de datos, cuando lo tenga todo listo para compartir la conexión virtual con otros, consulte [Publicar una conexión virtual y configurar permisos](https://help.tableau.com/current/online/es-es/dm_vconn_publish_save.htm).