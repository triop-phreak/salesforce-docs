---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9eceff6229dac4e635b6a2d5dfcdc843711095a5a99459e6c134e0e30ca85f83
title: Tableau Server - Clientbestandsservice
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db9c598fca6b2235ae51b5351161ce095ccca2a356fb031336a2181ed85fd4b3
description: Understand the Tableau Server Client File Service (CFS).
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Clientbestandsservice

Met de Clientbestandsservice worden bestanden opgeslagen en gedistribueerd die TSM nodig heeft (bijvoorbeeld certificaten, aanpassingsbestanden, enzovoort). Bestanden die door de Clientbestandsservice worden beheerd, worden hernoemd en verborgen voordat ze over de implementatie worden gedistribueerd. Met dit proces worden ook de parameters van de bestandskenmerken ingesteld die vereist zijn voor Tableau-services. Bestanden worden daarom niet aan één enkele bestandslocatie op het bestandssysteem toegewezen. Zorg ervoor dat u een off-box back-up hebt van alle bestanden die door de Clientbestandsservice worden beheerd.

De volgende bestanden worden beheerd door de Clientbestandsservice:

- SAML-certificaatbestand
- SAML-sleutelbestand
- SAML IdP-metadatabestand
- OpenID.static.file
- Kerberos.keytab-bestand
- LDAP Kerberos-keytab-bestand
- LDAP Kerberos-configuratiebestand
- Wederzijds SSL-certificaatbestand
- Wederzijds SSL-intrekkingsbestand
- Aanpassing header-logobestand
- Aanpassing aanmeldingslogobestand
- Aanpassing compact logobestand

De volgende bestanden worden niet beheerd of gedistribueerd door de Clientbestandsservice:

- Externe SSL-bestanden. De certificaat- en sleutelbestanden voor externe SSL worden opgeslagen en beheerd door de Coördinatieservice. U hoeft deze bestanden niet handmatig te distribueren.
- SSL-bestanden voor externe LDAP-identiteitenarchief. U moet het SSL-certificaatbestand handmatig naar elk knooppunt in het cluster distribueren. Zie [Versleuteld kanaal voor externe LDAP-identiteitenarchief configureren](https://help.tableau.com/current/server-linux/nl-nl/config_encrypt_ldap.htm).

De Clientbestandsservice functioneert op dezelfde manier als het Bestandsarchief voor bestanden die nodig zijn voor bedrijfsservices. Standaard wordt de Clientbestandsservice alleen geïnstalleerd op het initiële knooppunt van uw Tableau Server-installatie. Om de Clientbestandsservice te configureren voor hoge beschikbaarheid, raden wij u aan een instantie van de Clientbestandsservice te configureren op elk van de knooppunten waarop u de Coördinatieservice implementeert.

Als in een cluster een knooppunt mislukt waarop uw enige exemplaar van CFS wordt uitgevoerd, gaan alle bestanden die door CFS worden beheerd verloren. U dient die bestanden in CFS opnieuw in te vullen door certificaten en aangepaste afbeeldingen opnieuw te importeren en eventuele gerelateerde configuratiewijzigingen aan te brengen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het proces  Client File Service is niet zichtbaar op de statuspagina. Gebruik de TSM CLI om de status te bekijken. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Client File Service bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een Clientbestandsservice-proces mislukt? Niets, zolang er nog minstens één functionerend Clientbestandsservice-proces in het cluster aanwezig is. De controller stuurt bestandsoverdrachtsverzoeken door naar het andere werkende Clientbestandsservice-proces.

Mislukte Clientbestandsservice-processen worden automatisch opnieuw opgestart, zolang de computer zelf verder in goede staat is.