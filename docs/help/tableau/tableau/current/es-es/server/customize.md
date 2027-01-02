---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f51f681724704c3dd72adfc269f33ea504554278272d6e882c360e78b119de1d
title: Personalizar el servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/customize.md
canonical_url: https://help.tableau.com/current/server/es-es/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cd5f44d4b6ccceeef65c1b18f9e80eefcc81bf4fad9ee401dd585da66b02280
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[Saltar al contenido principal](#main-content)

# Personalizar el servidor

Puede cambiar el aspecto de las páginas web de Tableau Server si desea personalizarlo para su empresa o grupo. Puede aplicar estas personalizaciones:

- Cambiar el nombre de servidor que aparece en la pestaña del navegador, en las descripciones emergentes y en los mensajes.
- Cambiar los logotipos que aparecen en el entorno web.
    
    Para obtener más información, consulte [tsm customize](https://help.tableau.com/current/server/es-es/cli_customize.htm).
- Establecer el idioma que se usa para el entorno web y la configuración regional que se utiliza para las vistas. Consulte [Idioma y configuración regional de Tableau Server](https://help.tableau.com/current/server/es-es/lang_intro.htm).
- Instalar tipos de letra personalizados en Tableau Server y equipos cliente que se conectan a Tableau Server. Consulte [Usar fuentes personalizadas en Tableau Server](https://help.tableau.com/current/server/es-es/customize_fonts.htm).
- Agregar una nota personalizada a la página de inicio de sesión del servidor. La configuración de inicio de sesión permite agregar texto. Opcionalmente, puede añadir una URL para convertir el texto en un enlace. Esta nota también aparecerá si un usuario recibe un error de inicio de sesión.
    
    Las notas personalizadas no se muestran en Tableau Mobile. Si Tableau Server está configurado con [grupos de identidad](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm), la nota de personalización de inicio de sesión aparece tanto en la página de inicio de Tableau Server debajo de todas las opciones de inicio de sesión como en la página donde los usuarios de su grupo inicial (TSM configurado) indican su nombre de usuario y contraseña.
    
    Para establecer una nota personalizada, inicie sesión en un sitio en Tableau Server. En el panel de navegación izquierdo, seleccione Administrar todos los sitios de la lista desplegable de sitios. Seleccione Configuración y agregue un mensaje para Personalizar el inicio de sesión.
    
    Para obtener más información, consulte [Configuración de Server (general y de personalización)](https://help.tableau.com/current/server/es-es/maintenance_set.htm#SignInCustom).
- Agregue un mensaje personalizado al banner de bienvenida en la página de inicio para que todos los usuarios del servidor lo vean. El mensaje personalizado puede contener hasta 240 caracteres de texto e hipervínculos, así como un salto de párrafo. Los administradores también pueden desactivar el banner de bienvenida predeterminado de Tableau para el servidor.
    
    Para configurar un banner de bienvenida personalizado, inicie sesión en un sitio en Tableau Server. En el panel de navegación izquierdo, seleccione Administrar todos los sitios en la lista desplegable de sitios. Seleccione Configuración y vaya a la página Personalización.

Los administradores y los líderes de proyectos también pueden añadir imágenes para proyectos en la vista de miniaturas. Para obtener más información, consulte [Añadir una imagen de proyecto](https://help.tableau.com/current/server/es-es/custom_projectimage.htm).

## Otros artículos de esta sección