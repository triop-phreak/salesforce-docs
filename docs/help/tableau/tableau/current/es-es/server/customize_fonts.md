---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a1ece776cefd13738309f4fb1bfb109bf13e163e7279a0c4293d92a55023650
title: Usar fuentes personalizadas en Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/es-es/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e30e8f4dd26cc2d10cf8da555803efd88226a56c89efaa830879932bd70b175
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Usar fuentes personalizadas en Tableau Server

Se pueden usar fuentes personalizadas con Tableau Server. Si lo hace, la forma más segura de garantizar que los usuarios tendrán la experiencia que usted desea, es tener en cuenta lo siguiente:

\-- Las fuentes deben estar instaladas en el equipo donde se ejecute Tableau Server. En servidores Windows, instale las fuentes para todos los usuarios (seleccione Instalar para todos los usuarios). Una vez instaladas, reinicie Tableau Server para usar las nuevas fuentes.
- Las fuentes deben estar instaladas en todos los equipos cliente que se vayan a conectar a Tableau Server. Las fuentes deben estar instaladas localmente para que el navegador pueda mostrarlas correctamente.
- Como procedimiento recomendado, use las fuentes "seguras para la Web" que están instaladas de forma predeterminada en los principales navegadores. ya que así probablemente las fuentes se muestren correctamente en los equipos cliente.
- Los diferentes navegadores representan las mismas fuentes de forma diferente, por lo que, aunque el navegador cliente tenga la fuente personalizada instalada, puede tener un aspecto diferente al visualizarla en otros navegadores. Esto puede ser especialmente llamativo en los comentarios o títulos en los que se empleen limitaciones de espacio específicas para dar un efecto deliberado.

**Nota:** para obtener más información sobre cómo instalar fuentes en Windows, consulte [Microsoft Knowledge Base](https://support.microsoft.com/es-es/kb/314960).