# Avisa Doc - Protótipo (MVP)
Plataforma Inteligente para Gestão de Documentos Obrigatórios de PMEs. "Avisamos antes da multa chegar."

## Como executar
Requer Node.js 18 ou superior.
```
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # build de produção em dist/
```
Sem backend, sem API key. Dados salvos no localStorage. O botão "Restaurar dados de demonstração" fica no rodapé da sidebar.

## Roteiro da apresentação
1. Dashboard  2. Enviar documento (arquivo próprio ou documento de demonstração)  3. Leitura com IA simulada  4. Conferir, marcar a confirmação e salvar  5. Dashboard atualizado  6. Alertas (WhatsApp e e-mail simulados)

A leitura por IA é simulada: o nome do arquivo (alvara, licenca, pgr, pcmso) define os dados extraídos. Outros nomes recebem dados de demonstração em rodízio.
