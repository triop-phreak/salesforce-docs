---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93e7743fc655d6b24aeb3090f48609f61fdc1cdc35a6294165044a707d3c2d3f
title: 구독 및 데이터 기반 알림에 대한 액세스 확인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8535fcfc8d6f1cffbb5225ba2f734c34c65b35f5fffd520f945bc58f8ee079a
description: Ensure users can access subscriptions and data-driven alerts.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 구독 및 데이터 기반 알림에 대한 액세스 확인

사용자가 Tableau Server 툴바의 구독 및 알림 단추를 확인하고 관련 이메일을 받을 수 있게 하려면 다음을 수행합니다.

- **Tableau Server에서 SMTP 및 이벤트 알림 구성**: [구독을 위한 사이트 설정](https://help.tableau.com/current/server-linux/ko-kr/subscribe.htm)을 참조하십시오.
- **사용자에게 Tableau Server의 이메일 주소가 있는지 확인:** 사용자는 [자신의 계정 설정 페이지](http://onlinehelp.tableau.com/current/pro/desktop/ko-kr/useracct.htm)에서 이메일 주소를 업데이트할 수 있습니다.
- **데이터베이스 자격 증명 내장 또는 자격 증명 요구 안 함:** 뷰의 데이터를 이메일로 보내려면 Tableau Server가 사용자의 개입 없이 데이터에 액세스해야 합니다. 이렇게 하려면 내장된 데이터베이스 자격 증명이 있는 통합 문서 또는 Tableau Server 데이터 원본을 사용하거나, 통합 문서 게시 시점에 포함된 파일과 같이 자격 증명이 필요 없는 데이터를 사용하면 됩니다.
- **사용자가 필요한 통합 문서 및 뷰에 액세스할 수 있는지 확인:** 서버의 통합 문서 및 뷰에 대한 액세스는 보기 사용 권한으로 제어됩니다. 이메일 메시지의 콘텐츠에서 이미지를 받으려면 이미지/PDF 다운로드 사용 권한도 필요합니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm#permissioncapabilities)을 참조하십시오.
- **내장된 뷰의 신뢰할 수 있는 인증 방지:** 제한된 티켓(기본값)을 사용하여 내장된 뷰를 렌더링하면 구독 및 알림 단추가 나타나지 않습니다.
    
    (알림만 해당) 사용자가 보기 및 연결 기능을 사용하여 게시된 데이터 원본에 액세스할 수 있도록 합니다.