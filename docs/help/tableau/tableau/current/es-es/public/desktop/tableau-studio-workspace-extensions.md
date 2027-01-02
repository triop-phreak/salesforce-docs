---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a48f55e8e7271fc02b70a781925eebe0518bf9688e1f34e7ffeda455bd3f25d9
title: Usar extensiones del espacio de trabajo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 185742d39ab7a4a6a4297b4a652118348ca125d49402c73c91e520cc77d99894
description: Al funcionar a nivel de espacio de trabajo en lugar de en libros de trabajo individuales, las Extensiones de espacio de trabajo le permiten personalizar Tableau Studio añadiendo aplicaciones de panel lateral
---
[Saltar al contenido principal](#main-content)

# Usar extensiones del espacio de trabajo

Al funcionar a nivel de espacio de trabajo en lugar de en libros de trabajo individuales, las Extensiones de espacio de trabajo le permiten personalizar Tableau Studio añadiendo aplicaciones de panel lateral.

A diferencia de las extensiones de dashboard y de visualizaciones, que se aplican a un solo dashboard o a una sola hoja de trabajo, las extensiones de espacio de trabajo le permiten conectar herramientas externas a su flujo de trabajo y añadir funcionalidades de creación personalizadas.

## Añadir una extensión de espacio de trabajo

Las extensiones de espacio de trabajo se pueden importar como una colección de extensiones o recursos de DataApp compartidos por otros usuarios de Tableau como un archivo de paquete de Tableau, o bien se pueden añadir individualmente a Mi repositorio de Tableau en la carpeta Extensiones.

### Una extensión de espacio de trabajo independiente

1. Descargue el archivo .trex de la extensión en la carpeta Extensiones de Mi repositorio de Tableau.
2. En Tableau Studio, seleccione Extensiones y, a continuación, Agregar extensión de espacio de trabajo.
3. Navegue hasta la carpeta de su repositorio de Tableau, seleccione la extensión y, a continuación, pulse Abrir.

La extensión se carga en su espacio de trabajo y aparece un icono en la barra de herramientas.

### Una extensión del espacio de trabajo como parte de un paquete

Los paquetes le permiten agrupar contenido web junto con DataApps y extensiones, como extensiones de espacio de trabajo, de visualización y de dashboard, directamente en un archivo .tpkg para simplificar el uso compartido.

1. Descargue el archivo del paquete en su carpeta del repositorio de Tableau.
2. En Tableau Studio, seleccione Archivo y, a continuación, Importar paquete.
3. Navegue hasta la carpeta de su repositorio de Tableau, seleccione el paquete y luego pulse Abrir.

El paquete se carga en su espacio de trabajo y aparece un icono en la barra de herramientas.

## Administrar extensiones del espacio de trabajo

Puede eliminar o deshabilitar las extensiones de su espacio de trabajo en cualquier momento.

1. En Tableau Studio, seleccione Extensiones y, a continuación, Administrar extensiones del espacio de trabajo.
2. En el cuadro de diálogo que se abre, busque la extensión del espacio de trabajo.
3. Para deshabilitar la extensión, cambie el botón habilitado a desactivado y, a continuación, pulse Aceptar.
4. Para eliminar la extensión, seleccione el icono en forma de papelera a la derecha de la extensión.
5. En el cuadro de diálogo de confirmación que aparece, pulse Sí para confirmar la eliminación.

**Nota**: Al eliminar una extensión de su espacio de trabajo, no se borrarán los archivos .trex o .tpgk almacenados en su repositorio de Tableau.Para mantener un espacio de trabajo organizado, le sugerimos que revise y limpie periódicamente los archivos de esta carpeta.