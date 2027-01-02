---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 735962791cd49f4402e3daffa522ea9b9304cc7ecdfe3cf30b1cb05ddb05d7c0
title: 다중 노드 업그레이드 -- 설치 실행
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/ko-kr/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e42c5504fc46540fe681672c1971e2629dc3df9def25c6c8a4dae03538d73cd8
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 다중 노드 업그레이드 -- 설치 실행

## 설치 실행

1. 로컬 관리자 그룹의 멤버인 계정으로 초기 노드에 로그온합니다.
    
    **참고:** Tableau Server가 인증에 Active Directory/LDAP를 사용하는 경우 사용자는 로그온 시 도메인 계정을 사용해야 합니다. 로컬 관리자 계정을 사용하면 업그레이드 스크립트를 실행할 때 오류가 발생합니다.
2. Tableau Server 설치 프로그램을 복사한 폴더로 이동하고 설치 프로그램을 실행합니다. 이렇게 하면 기존의 실행 중인 버전과 함께 새 버전의 Tableau Server가 동시에 설치됩니다.
3. 설치 프로그램은 시스템 리소스를 검사하여 컴퓨터가 최소 요구 사항 및 추천 항목을 충족하는지 확인합니다.
4. 설치 프로그램은 기존 버전의 위치를 표시하고 새 버전을 같은 위치에 나란히 설치합니다. 설치 위치는 변경할 수 없습니다.
5. 초기 노드에서 설치가 수행될 때 설치 프로그램의 마지막 페이지에서 업그레이드가 아직 완료되지 않았다는 메시지가 표시됩니다. 업그레이드 스크립트를 실행하여 업그레이드를 완료해야 합니다. 초기 노드에서 설치 프로그램 창을 열린 상태로 두고 클러스터의 다른 모든 노드에서 설치를 계속합니다.
    
    **중요:** 업그레이드 스크립트를 실행하기 전에 모든 노드에서 _반드시_ 새 버전을 설치해야 합니다. 클러스터의 모든 노드에 새 버전을 설치하기 전까지는 _업그레이드 스크립트를 실행하지 마십시오_.

계속해서 [다중 노드 업그레이드 -- 각 노드에서 설치 실행](https://help.tableau.com/v0.0/server/ko-kr/server-upgrade-baseline-multinode-setup-add-nodes.htm)을 진행합니다.