---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c342d5b476fc8563a8dabec584df4973dd5ff8fbabd6dbed38845e58aaa40cf
title: Klientfiltjänst (CFS) för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e79d97341163ffc5c55fe7fa218ada877fe62fb3ef4185f75ef09af98b45f76
description: Understand the Tableau Server Client File Service (CFS).
---
[Hoppa till huvudinnehåll](#main-content)

# Klientfiltjänst (CFS) för Tableau Server

Klientfiltjänsten (CFS) lagrar och distribuerar filer som krävs av TSM (t.ex. Certifikat, anpassningsfiler osv.). Filer som hanteras av klientfiltjänsten döps om och anonymiseras innan de distribueras över distributionen. Den här processen omvandlar även filattributen som krävs för Tableau-tjänsterna till parametrar. Därför mappas inte filer till en enda filplats i filsystemet. Kontrollera att du har en säkerhetskopia i molnet av alla filer som hanteras av CFS.

Följande filer hanteras av CFS:

- SAML-certifikatfil
- SAML-nyckelfil
- SAML IdP-metadatafil
- OpenID.static.file
- Kerberos.keytab-fil
- LDAP Kerberos keytab-fil
- LDAP Kerberos conf-fil
- Ömsesidig SSL-certifikatfil
- Ömsesidig SSL-återkallningsfil
- Anpassningsfil för rubriklogotyp
- Anpassningsfil för inloggningslogotyp
- Anpassningsfil för kompakt logotyp

Följande filer hanteras eller distribueras inte av CFS:

- Externa SSL-filer. Certifikat- och nyckelfiler för extern SSL lagras och hanteras av samordningstjänsten. Du behöver inte distribuera dessa filer manuellt.
- SSL-filer för extern LDAP-identitetslagring. Du måste distribuera SSL-certifikatfilen manuellt till varje nod i klustret. Läs mer i [Konfigurera den krypterade kanalen till LDAP:s externa identitetsregister](https://help.tableau.com/current/server-linux/sv-se/config_encrypt_ldap.htm).

Klientfiltjänsten fungerar på samma sätt som fillagring för filer som krävs av företagstjänster. Som standard är CFS endast installerat på den ursprungliga noden i installationen av Tableau Server. Om du vill konfigurera CFS för hög tillgänglighet rekommenderar vi att du konfigurerar en instans av CFS på var och en av de noder där du distribuerar samordningstjänsten.

Om en nod, i ett kluster, kör din enda instans av CFS och misslyckas, förloras alla filer som hanteras av CFS. Du måste då fylla på CFS för dessa filer genom att importera certifikat och anpassade bilder på nytt samt göra eventuella relaterade konfigurationsändringar.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för processen  Client File Service visas inte på statussidan. Använd TSM CLI för att visa statusen. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genererats av processen  Client File Service finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Vad händer när en CFS-process misslyckas? Inget, förutsatt att det fortfarande finns minst en fungerande CFS-process i klustret. Styrenheten omdirigerar filöverföringsbegäran till den andra fungerande CFS-processen.

En misslyckad klientfiltjänst startar om automatiskt så länge datorn är felfri i övrigt.