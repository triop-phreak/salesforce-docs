---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34f1463b32a005abbd78c16ba9d22b3511b940f517d18d85d2e9c4126a7fde68
title: Trafic vers les vues
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/adminview_serveract.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4cb472dd41ed2fc4b5e078645ff6f8777f576bdbfb454f8acaa6c97d33b0d7d9
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Passer au contenu principal](#main-content)

# Trafic vers les vues

La vue Trafic vers les vues vous permet de voir quelle quantité de votre trafic utilisateur est dirigé vers les vues.

Vous pouvez filtrer l’information affichée et le laps de temps en sélectionnant la vue, le classeur et la période. Les administrateurs de serveurs peuvent spécifier le site.

![Deux graphiques linéaires affichent le nombre total de vues par jour et par heure pour deux utilisateurs distincts.](/tableau/next/fr-ca/server/fr-ca/Img/adminview_user_traffic_views.png)

Deux lignes chronologiques situées en haut de la vue montrent comment les sources de données sont utilisées sur une période que vous spécifiez (la période par défaut couvre les 7 derniers jours)  :

- Quelle est le nombre total de vues par jour : montre le nombre total de vues par jour, en fonction des filtres que vous définissez. Placez le curseur de la souris sur un point de la ligne pour voir le nombre de vues. Sélectionnez le point pour mettre à jour les autres sections de la vue en fonction de votre sélection.
- Quelle est le nombre total de vues selon l’heure du jour : montre le nombre total de vues selon l’heure du jour. Les filtres et les sélections ont un impact sur ce graphique.

Deux graphiques à barres situés au bas de la vue montrent les résultats qui sont filtrés par le filtre Nombre de vues min en haut de la vue. Ils montrent les vues qui bénéficient du plus grand nombre d’accès et les utilisateurs qui accèdent le plus souvent aux vues. Seuls les utilisateurs et les vues dont le nombre est supérieur ou égal au nombre minimal de vues minimum sont affichés :

- Quelles sont les vues les plus consultées : liste des vues les plus visitées. Comme dans les autres sections de la vue, l’information est limitée par les filtres et les sélections que vous effectuez.
- Qui accède aux vues le plus souvent : montre les utilisateurs qui accèdent le plus souvent aux vues et est limité par les filtres et les sélections que vous effectuez.