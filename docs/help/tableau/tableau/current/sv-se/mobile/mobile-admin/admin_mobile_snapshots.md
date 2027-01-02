---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d0abbe2e10b0605dff84d251b310e3279cae46160424053ae704e8e88669c65
title: Hantera Tableau Mobile-data på enheter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/mobile/mobile-admin/admin_mobile_snapshots.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b58c2b44412bc3b66ebb1d22afb7406686233c217cc6a355b206b58a64c2898
description: När mobilanvändare interagerar med innehåll i Tableau Server eller Tableau Cloud bearbetar servern underliggande affärsdata, och Tableau Mobile-appen återger det på skärmen
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera Tableau Mobile-data på enheter

## Om cachelagrade förhandsgranskningar och metadata

När mobilanvändare interagerar med innehåll i Tableau Server eller Tableau Cloud bearbetar servern underliggande affärsdata, och Tableau Mobile-appen återger det på skärmen. För att innehållet ska visas snabbare cachelagrar Tableau Mobile följande innehåll på en användares enhet:

- Förhandsgranskningar av arbetsböcker och vyer som angetts som startsidor, arbetsböcker och vyer i favoriter samt arbetsböcker och vyer som ingår i favoritsamlingar.
- Metadata om arbetsböcker och vyer i favoriter, som namn och tidpunkt för den senaste synkroniseringen med servern.

Det här innehållet krypteras av Tableau Mobile tillsammans med annan känslig information. Mer information finns i [Datakryptering på mobilenheter](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_secure_communication.htm#encryption-at-rest).

För att öka skyddet ännu mer tas lokalt lagrade data bort helt när:

- En användare loggar ut från servern eller avinstallerar Tableau Mobile-appen.
- Du tar bort ett användarkonto från Tableau Server eller Tableau Cloud, och användaren försöker logga in med Tableau Mobile.

För att få största möjliga kontroll bör du hantera enheter med ett MDM- eller MAM-system, eftersom du då kan ta bort Tableau Mobile-appen tillsammans med allt dess offlineinnehåll.

## Inaktivera offlineförhandsgranskningar för en plats

Som standard är offlineförhandsgranskningar aktiverat för alla platser. Tableau-administratörer kan inaktivera offlineförhandsgranskningar för specifika platser, vilket innebär att arbetsböcker och vyer inte kan lagras på användarnas enheter. När offlineförhandsgranskningar är inaktiverade visas förhandsgranskningar i Tableau Mobile som lågupplösta miniatyrbilder, och detaljerade data är dolda.

1. Logga in på servern och platsen som administratör i en webbläsare.
2. Välj Inställningar i navigeringsrutan.
3. Under inställningarna för Tableau Mobile avmarkerar du Aktivera förhandsgranskningar offline.

**Obs!** Enskilda användare kan också inaktivera offlineförhandsgranskningar i [inställningarna för appen](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_get_started.htm#Change).

## Optimera återgivning på klientsidan med Tableau Server

Om du är Tableau Server-administratör kan du optimera prestanda genom att styra när vyer återges på servern i stället för på mobilenheterna. Valet beror på hur komplex vyn är, vilket i sin tur beror på bland annat antalet markeringar, rader och kolumner. Om vyn är mindre komplex så går det snabbare om mobilenheten återger vyn. Om en vy är mer komplex går det snabbare att skicka en begäran till Tableau Server och dra nytta av serverns större beräkningskraft.

Som serveradministratör kan du konfigurera när återgivning på klientsidan ska ske på mobilenheter genom att justera tröskelvärdet för komplexitet. Du kan till exempel sänka tröskelvärdet för mobila enheter om du märker att vyer visas långsamt på dem. Eller så kan du öka tröskelvärdet för att minska antalet begäranden till Tableau Server.

Som standard är tröskelvärdet för komplexitet för mobila enheter 60. Om du vill justera tröskelvärdet för komplexitet anger du följande i kommandoradsgränssnittet för Tableau Services Manager:

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v [new value]`

Om du till exempel vill ändra tröskelvärdet för mobilenheter till 40 så anger du följande kommando:

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v 40`

Du kan läsa mer om detta i de här avsnitten i hjälpen för Tableau Server:

- [Konfigurera återgivning på klientsidan](https://help.tableau.com/current/server/sv-se/browser_rendering.htm)
- [Alternativ för TSM configuration set](https://help.tableau.com/current/server/sv-se/cli_configuration-set_tsm.htm)