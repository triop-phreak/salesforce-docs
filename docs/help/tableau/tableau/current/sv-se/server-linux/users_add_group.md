---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db958c163f51e2ee96bb11a7530b8ae6bfa944dad00edf1226253984a6fa79f9
title: Lägg till användare till en grupp
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: adc135081ebc2fda7167f02c46e4a8d938a14d35910edca44fcbaf09e7f04d20
description: Add users to a group on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägg till användare till en grupp

Du kan organisera Tableau Server\-användare i grupper för att göra det lättare att hantera flera användare. Du kan skapa grupper på servern eller importera grupper från Active Directory.

Om du hanterar användare med ett [Externt identitetsregister](https://help.tableau.com/current/server-linux/sv-se/plan_identity_store.htm#external), till exempel Active Directory, lägger du till användare i en grupp via själva det externa identitetsregistret. När användare har lagts till i en grupp i det externa identitetsregistret kan Tableau Server uppdatera dessa användare genom att synkronisera gruppen användare i det externa identitetsregistret med användargruppen på Tableau Server.

Om du till exempel vill hålla gruppmedlemsskapen i Active Directory aktuella rekommenderar vi att du granskar följande:

- Platsadministratörer kan på begäran synkronisera valda grupper på en plats. Mer information finns i [Synkronisera Active Directory-grupper på servern](https://help.tableau.com/current/server-linux/sv-se/groups_create_adsync.htm).
- Serveradministratörer kan synkronisera alla Active Directory-grupper på servern baserat på ett schema eller på begäran. Mer information finns i [Synkronisera alla Active Directory-grupper på servern](https://help.tableau.com/current/server-linux/sv-se/groups_globalsync.htm).

**Obs!**

- Tableau Server konfigurerad med LDAP-identitetsregister motsvarar Active Directory när det gäller synkronisering av användare och grupper. Funktioner för Active Directory-synkronisering i Tableau Server fungerar smidigt med korrekt konfigurerade LDAP-lösningar. När identitetspooler är konfigurerade kan du inte lägga till grupper i en identitetspool.
- Att lägga till grupper till en [identitetspool](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm) stöds inte. Endast enskilda användare kan läggas till i en identitetspool.

Om du hanterar användare med ett [Lokalt identitetsregister](https://help.tableau.com/current/server-linux/sv-se/plan_identity_store.htm#local) använder du nedanstående procedurer för att lägga till användare i en grupp.

Om du vill lägga till en användare i en grupp måste gruppen redan finnas.

## Lägg till användare till en grupp (sidan Användare)

1. Klicka på **Användare** på en plats.
2. Välj de användare som du vill lägga till i en grupp och klicka sedan på **Åtgärder** > Gruppmedlemskap.
    
    ![En användarlista med visningsnamn, varav två är valda att ingå i en gruppåtgärd.](/tableau/current/sv-se/server-linux/sv-se/Img/users7.png)
3. Markera grupperna i dialogrutan Gruppmedlemskap och klicka sedan på **Spara**.

## Lägg till användare i en grupp (sidan Grupper)

1. Klicka på **Grupper** på en plats och sedan på gruppens namn.
    
    ![En lista över grupper med kryssrutor för val.](/tableau/current/sv-se/server-linux/sv-se/Img/groups_addusers_group.png)
2. På gruppens sida klickar du på **Lägg till användare.**
    
    ![En gruppsida med knappen Lägg till användare.](/tableau/current/sv-se/server-linux/sv-se/Img/groups_addusers.png)
3. Markera de användare som ska läggas till i dialogrutan Lägg till användare och klicka sedan på **Lägg till användare**.