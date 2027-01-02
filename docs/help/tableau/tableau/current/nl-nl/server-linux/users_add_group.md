---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 621778111dcf369807231747bbea8d265653c5a1e1205b4a3d24fd5b932ed4e7
title: Gebruikers toevoegen aan een groep
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fde9c3ffde3e9beb258970a304db8ef6344ce53d4850ba3e29a69644f1681cc
description: Add users to a group on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikers toevoegen aan een groep

U kunt Tableau Server\-gebruikers in groepen ordenen, zodat u meerdere gebruikers gemakkelijker kunt beheren. U kunt groepen op de server maken of groepen importeren uit Active Directory.

Als u gebruikers beheert met een [Extern identiteitenarchief](https://help.tableau.com/current/server-linux/nl-nl/plan_identity_store.htm#external), zoals Active Directory, voegt u gebruikers via het externe identiteitenarchief zelf toe aan een groep. Zodra gebruikers aan een groep in het externe identiteitenarchief zijn toegevoegd, kan Tableau Server deze gebruikers bijwerken door de groep gebruikers in het externe identiteitenarchief te synchroniseren met de groep gebruikers op Tableau Server.

Als u bijvoorbeeld het Active Directory-groepslidmaatschap up-to-date wilt houden, raden we u aan het volgende te controleren:

- Sitebeheerders kunnen op aanvraag geselecteerde groepen op een site synchroniseren. Zie [Active Directory-groepen op een site synchroniseren](https://help.tableau.com/current/server-linux/nl-nl/groups_create_adsync.htm) voor meer informatie.
- Serverbeheerders kunnen alle Active Directory-groepen op de server synchroniseren op basis van een planning of op aanvraag. Zie [Alle Active Directory-groepen op de server synchroniseren](https://help.tableau.com/current/server-linux/nl-nl/groups_globalsync.htm) voor meer informatie.

**Opmerkingen:**

- In de context van gebruikers- en groepssynchronisatie is Tableau Server geconfigureerd met LDAP-identiteitenarchief gelijk aan Active Directory. Active Directory-synchronisatiefuncties in Tableau Server werken naadloos met correct geconfigureerde LDAP-directoryoplossingen. Wanneer identiteitspools zijn geconfigureerd, kunt u geen groepen aan een identiteitspool toevoegen.
- Groepen toevoegen aan een [identiteitspool](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm) wordt niet ondersteund. Alleen individuele gebruikers kunnen aan een identiteitspool worden toegevoegd.

Als u gebruikers beheert met een [Lokaal identiteitenarchief](https://help.tableau.com/current/server-linux/nl-nl/plan_identity_store.htm#local), gebruikt u de onderstaande procedures om gebruikers aan een groep toe te voegen.

Om een gebruiker aan een groep toe te voegen, moet de groep al bestaan.

## Gebruikers toevoegen aan een groep (pagina Gebruikers)

1. Klik op een site op **Gebruikers**.
2. Selecteer de gebruikers die u aan de groep wilt toevoegen en klik vervolgens op **Acties** > Groepslidmaatschap.
    
    ![Een gebruikerslijst met weergavenamen, waarvan er twee zijn geselecteerd om deel uit te maken van een groepsactie.](/tableau/current/nl-nl/server-linux/nl-nl/Img/users7.png)
3. Selecteer de groepen in het dialoogvenster Groepslidmaatschap en klik vervolgens op **Opslaan**.

## Gebruikers toevoegen aan een groep (pagina Groepen)

1. Klik op een site op **Groepen** en klik vervolgens op de naam van de groep.
    
    ![Een lijst met groepen met selectievakjes om in en uit te schakelen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/groups_addusers_group.png)
2. Klik op de pagina van de groep op **Gebruikers toevoegen**.
    
    ![Groepspagina met de knop Gebruikers toevoegen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/groups_addusers.png)
3. Selecteer in het dialoogvenster Gebruikers toevoegen de gebruikers die u wilt toevoegen en klik vervolgens op **Gebruikers toevoegen**.