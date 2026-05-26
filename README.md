# Conversor de Moedas

Projeto simples de conversão de moeda entre Dólar (USD) e Real (BRL).

## Descrição

Este conversor utiliza a API pública `economia.awesomeapi.com.br` para buscar a cotação atual do par `USD-BRL` e permite:

- converter de Dólar para Real
- converter de Real para Dólar

## Estrutura do projeto

- `index.html` - página principal com a interface do conversor
- `assets/css/style.css` - estilos para a página
- `assets/js/script.js` - lógica de conversão e integração com API

## Como usar

1. Abra o arquivo `index.html` em um navegador.
2. Escolha a direção da conversão:
   - `U$ → R$` para converter de dólares para reais
   - `R$ → U$` para converter de reais para dólares
3. Insira o valor no campo de entrada.
4. Clique em `Converter` ou pressione `Enter`.
5. O resultado aparecerá abaixo do botão.

## Observações

- O valor é validado antes da conversão.
- Em caso de erro na requisição da cotação, uma mensagem de alerta é exibida.
- O botão de conversão é desabilitado enquanto a cotação está sendo buscada.

## Requisitos

- Navegador moderno com suporte a JavaScript
- Conexão com internet para acessar a API de cotação

## Melhorias possíveis

- adicionar suporte para outras moedas
- permitir conversão automática com histórico de cotações
- melhorar a interface com animações e mensagens de erro mais amigáveis

---
