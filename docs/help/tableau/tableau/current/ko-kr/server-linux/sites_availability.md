---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d108c73beb36b7020a9140794ce29a1c0cc78caf749586a39a0abea477b399e
title: 사이트 가용성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a1c851f4ca807108cd0553670d691ac2e428469c814144cf043b8ca345086e9
description: Activate or suspend a Tableau Server site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트 가용성

사이트 가져오기 실패로 인해 또는 서버 관리자가 일정 시간 동안 사이트를 일시 중단하도록 선택했기 때문에 사이트가 일시 중단되거나 잠길 수 있습니다.

사이트가 일시 중단된 경우 서버 관리자만 사이트를 활성화하여 다시 사용할 수 있게 만들 수 있습니다.

**참고**: 사이트가 잠기고 서버 인터페이스를 통해 사이트 페이지에 액세스할 수 없는 경우 [tsm sites unlock](https://help.tableau.com/current/server-linux/ko-kr/cli_sites_tsm.htm#TSMUnlock) 명령을 사용하여 상태를 활성으로 변경합니다.

## 사이트를 활성화하거나 일시 중단하려면 다음을 수행합니다.

1. 사이트 메뉴에서 모든 사이트 관리를 클릭한 다음 사이트를 클릭합니다.
2. 사이트를 선택한 다음 동작 > 활성화 또는 일시 중단을 선택합니다.
    
    ![드롭다운 메뉴가 열려 있고 '활성화...' 동작이 선택된 Tableau 사이트 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_activate.png)