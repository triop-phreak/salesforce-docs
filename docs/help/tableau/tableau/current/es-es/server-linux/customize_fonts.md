---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef36c5d6afc17a93a6a89c559425203f248a52e97fe8050c6e4d86dfc3ee418a
title: Usar fuentes personalizadas en Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/customize_fonts.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 452cbf825375bdd865d0c0587948be7a98949ae6c4c3b20e42272518bb6129a3
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Usar fuentes personalizadas en Tableau Server

Se pueden usar fuentes personalizadas con Tableau Server. Si lo hace, la forma más segura de garantizar que los usuarios tendrán la experiencia que usted desea, es tener en cuenta lo siguiente:

\-- Las fuentes deben estar instaladas en el equipo donde se ejecute Tableau Server. Una vez instaladas, reinicie Tableau Server para usar las nuevas fuentes.
- Las fuentes deben estar instaladas en todos los equipos cliente que se vayan a conectar a Tableau Server. Las fuentes deben estar instaladas localmente para que el navegador pueda mostrarlas correctamente.
- Como procedimiento recomendado, use las fuentes "seguras para la Web" que están instaladas de forma predeterminada en los principales navegadores. ya que así probablemente las fuentes se muestren correctamente en los equipos cliente.
- Los diferentes navegadores representan las mismas fuentes de forma diferente, por lo que, aunque el navegador cliente tenga la fuente personalizada instalada, puede tener un aspecto diferente al visualizarla en otros navegadores. Esto puede ser especialmente llamativo en los comentarios o títulos en los que se empleen limitaciones de espacio específicas para dar un efecto deliberado.

**Nota:** Para obtener más información sobre cómo instalar fuentes en Linux, consulte la documentación y contacte con el servicio de soporte técnico de su distribución Linux.