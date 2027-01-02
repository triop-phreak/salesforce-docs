---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b41575cf8c6f9454f886031bcaa0d2a17f6d0583f7b94c76be7e1e7cd42c10d
title: 다중 노드 업그레이드 -- 각 노드에서 설치 실행
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d7b4969a93ad3312be5d2825d425ce232412683d6331f86911cbbc331cd8284
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 다중 노드 업그레이드 -- 각 노드에서 설치 실행

## 설치 실행

각 추가 노드에서 Tableau Server 설치 프로그램을 복사한 폴더로 이동하고 초기 노드에서 했던 것처럼 설치 프로그램을 실행합니다. 이렇게 하면 기존의 실행 중인 버전과 함께 새 버전의 Tableau Server가 각 노드에 동시에 설치됩니다.

각 추가 노드에서 설치가 수행될 때 설치 프로그램의 마지막 페이지에서 업그레이드가 아직 완료되지 않았다는 메시지가 표시됩니다. 업그레이드 스크립트 자동 시작이 선택되지 _않았는지_ 확인하고 확인을 클릭하여 설치 프로그램 창을 닫습니다. 모든 노드에 새 버전이 설치된 후에 업그레이드 스크립트를 실행합니다.

계속해서 [다중 노드 업그레이드 -- 업그레이드 스크립트 실행](https://help.tableau.com/current/server/ko-kr/server-upgrade-baseline-multinode-run-script.htm)을 진행합니다.