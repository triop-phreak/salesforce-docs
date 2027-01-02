---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7c5c8ac19b61f5e648519d6b1542d169dc6672d76365660cda7eac45d51e7b0
title: 다중 노드 Tableau Server 컴퓨터 다시 시작(Linux)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7903facdf2b64bde01614500a4804b9a5cd8ce8b08f08030535232ab719476c9
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 다중 노드 Tableau Server 컴퓨터 다시 시작(Linux)

Tableau Server의 다중 노드 설치를 실행하는 컴퓨터를 다시 시작하려면 몇 가지 특정 단계를 수행해야 합니다.

Tableau Server의 다중 노드 설치를 실행하는 컴퓨터를 다시 시작하려면 다음 단계를 수행합니다.

1. Tableau Server를 중지합니다. 이렇게 하려면 다음을 수행합니다.
    
    1. 초기 노드에서 터미널 세션을 엽니다.
    2. 다음 tsm 명령을 실행합니다.
        
        tsm stop
    3. Tableau Server가 중지될 때까지 기다립니다.
2. 추가 노드 컴퓨터를 다시 시작합니다. 추가 노드 컴퓨터는 TSM 컨트롤러를 실행하는 컴퓨터를 _제외한_ 다른 모든 컴퓨터입니다.
3. 설치된 TSM(Tableau 서비스 관리자) 프로세스를 포함하여 각 추가 노드 컴퓨터가 완전히 다시 시작될 때까지 기다립니다.
4. 초기 노드 컴퓨터(TSM 컨트롤러를 실행하는 컴퓨터)를 다시 시작합니다. Tableau Server가 완전히 다시 시작되어 실행 중이면 각 추가 노드에 대한 연결을 복원해야 합니다.