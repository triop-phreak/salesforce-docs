---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 635f52172402c58bbd598d2921306dc62c98f72eaa1ed40bc986da2e6267d781
title: Adicionar uma imagem de projeto
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/custom_projectimage.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c051650ea5ea74818919045479281141e10a15ba331f5b6e9a7bc112e00be98
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar uma imagem de projeto

Para ajudar a distinguir projetos que você gerencia no Tableau Server (e ajudar seus usuários a encontrá-los), você pode adicionar uma imagem que aparecerá na miniatura. Sua imagem deve atender aos seguintes requisitos:

- A imagem deve ser acessível usando o protocolo HTTPS. O diretório de rede compartilhado e os protocolos relacionados (UNC, SMB, AFP, NFS etc.) não são suportados. O protocolo HTTP para imagens de projeto não é compatível com o Google Chrome.
- Todos os usuários que acessam o projeto devem ter, no mínimo, permissão "somente leitura" na imagem de destino.
- A imagem deve ser um formato de internet comum: .jpg, png ou gif.

![Página de exploração personalizada com projetos classificados em TI, Desenvolvimento, Soluções para clientes e Estatísticas.](/tableau/current/pt-br/server-linux/pt-br/Img/custom_projectimage.png)

## Definir uma imagem de projeto

1. Entre em um site no Tableau Server. Na lista de Projetos de nível superior aos quais tem acesso, selecione ou navegue até o projeto que deseja atualizar. Neste exemplo, adicionaremos uma imagem à pasta de projeto Estatísticas.
    
    Se você não tiver certeza de onde encontrar um projeto secundário, use a lista suspensa Explorar e selecione Todos os projetos.
2. Clique no ícone Detalhes (i), para abrir a caixa de diálogo Detalhes do projeto e clique em Editar.
    
    ![Página de detalhes do projeto mostrando o proprietário, a data de criação e opções para editar, alterar o proprietário e excluir o projeto.](/tableau/current/pt-br/server-linux/pt-br/Img/custom_projectimage_2.png)
3. No campo Sobre, você pode inserir uma descrição do projeto (opcional), por exemplo, “Estatísticas globais e dos EUA”. No final da descrição do projeto, adicione a URL da sua imagem usando a sintaxe a seguir:
    
    `!http://www.example.com/image.png!`
    
    ![Página de detalhes do projeto mostrando estatísticas globais e dos EUA com opções para detalhes do projeto e edição.](/tableau/current/pt-br/server-linux/pt-br/Img/custom_projectimage_3.png)
    
    Selecione Mostrar dicas de formatação para ver como é possível formatar o texto da descrição.
    
    **Observação:** as imagens inseridas nas descrições do projeto não podem ser redimensionadas ou posicionadas. O tamanho recomendado é 300 x 184 pixels. As imagens que não têm 300 x 184 pixels podem ser esticadas, reduzidas ou cortadas para se ajustarem à largura da miniatura. Além disso, elas devem ser adicionadas no final da descrição do projeto e estão incluídas em **!** (pontos de exclamação), caso contrário, não serão exibidas como miniatura.
4. Clique em Salvar.
    
    ![Página de exploração personalizada com projetos classificados em TI, Desenvolvimento, Soluções para clientes e Estatísticas.](/tableau/current/pt-br/server-linux/pt-br/Img/custom_projectimage_4.png)