---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d88d679cd4cbc1f0f4391bf25b1f1e333c3742510ef7404fa3900ad672645e49
title: Lägg till användare till en grupp
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/users_add_group.md
canonical_url: https://help.tableau.com/current/server/sv-se/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c171f9d75739354d1d72a8444b8976c257fc83347526ae250e89d2aa3a2b14a4
description: Add users to a group on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägg till användare till en grupp

Du kan organisera Tableau Server\-användare i grupper för att göra det lättare att hantera flera användare. Du kan skapa grupper på servern eller importera grupper från Active Directory.

Om du hanterar användare med ett [Externt identitetsregister](https://help.tableau.com/current/server/sv-se/plan_identity_store.htm#external), till exempel Active Directory, lägger du till användare i en grupp via själva det externa identitetsregistret. När användare har lagts till i en grupp i det externa identitetsregistret kan Tableau Server uppdatera dessa användare genom att synkronisera gruppen användare i det externa identitetsregistret med användargruppen på Tableau Server.

Om du till exempel vill hålla gruppmedlemsskapen i Active Directory aktuella rekommenderar vi att du granskar följande:

- Platsadministratörer kan på begäran synkronisera valda grupper på en plats. Mer information finns i [Synkronisera Active Directory-grupper på servern](https://help.tableau.com/current/server/sv-se/groups_create_adsync.htm).
- Serveradministratörer kan synkronisera alla Active Directory-grupper på servern baserat på ett schema eller på begäran. Mer information finns i [Synkronisera alla Active Directory-grupper på servern](https://help.tableau.com/current/server/sv-se/groups_globalsync.htm).

**Obs!**

- Tableau Server konfigurerad med LDAP-identitetsregister motsvarar Active Directory när det gäller synkronisering av användare och grupper. Funktioner för Active Directory-synkronisering i Tableau Server fungerar smidigt med korrekt konfigurerade LDAP-lösningar. När identitetspooler är konfigurerade kan du inte lägga till grupper i en identitetspool.
- Att lägga till grupper till en [identitetspool](https://help.tableau.com/current/server/sv-se/identity_pools.htm) stöds inte. Endast enskilda användare kan läggas till i en identitetspool.

Om du hanterar användare med ett [Lokalt identitetsregister](https://help.tableau.com/current/server/sv-se/plan_identity_store.htm#local) använder du nedanstående procedurer för att lägga till användare i en grupp.

Om du vill lägga till en användare i en grupp måste gruppen redan finnas.

## Lägg till användare till en grupp (sidan Användare)

1. Klicka på **Användare** på en plats.
2. Välj de användare som du vill lägga till i en grupp och klicka sedan på **Åtgärder** > Gruppmedlemskap.
    
    ![En användarlista med visningsnamn, varav två är valda att ingå i en gruppåtgärd.](/tableau/current/sv-se/server/sv-se/Img/users7.png)
3. Markera grupperna i dialogrutan Gruppmedlemskap och klicka sedan på **Spara**.

## Lägg till användare i en grupp (sidan Grupper)

1. Klicka på **Grupper** på en plats och sedan på gruppens namn.
    
    ![En lista över grupper med kryssrutor för val.](/tableau/current/sv-se/server/sv-se/Img/groups_addusers_group.png)
2. På gruppens sida klickar du på **Lägg till användare.**
    
    ![En gruppsida med knappen Lägg till användare.](/tableau/current/sv-se/server/sv-se/Img/groups_addusers.png)
3. Markera de användare som ska läggas till i dialogrutan Lägg till användare och klicka sedan på **Lägg till användare**.