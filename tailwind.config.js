export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: { extend: {
    colors: {
      brand: { 50:'#FFF4EC',100:'#FFE5D1',400:'#FF8A3D',500:'#F26A1B',600:'#D95A10' },
      plum: { 50:'#F4F1FD',100:'#E7E0FA',600:'#5B3FD0',800:'#2E1F6B',900:'#1F1450' },
      ink: { 500:'#6B6880',700:'#3A3750',900:'#1F1D2E' }
    },
    fontFamily: { sans: ['"Segoe UI"','system-ui','-apple-system','Roboto','Helvetica','Arial','sans-serif'] }
  } }
}
