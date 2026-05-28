import Button from 'react-bootstrap/Button';
import CardBootstrap from 'react-bootstrap/Card';

function Card({ title, instructor, price, imageSrc }) {
  return (
    <CardBootstrap 
      style={{ width: '20rem', backgroundColor: '#1e222b', border: 'none' }} 
      className="mx-auto my-3 shadow-lg text-center text-white rounded-3 p-3"
    >
      {/* Contenedor de la Imagen */}
      <div style={{ backgroundColor: '#fff', borderRadius: '4px', overflow: 'hidden' }}>
        <CardBootstrap.Img 
          variant="top" 
          src={imageSrc} 
          style={{ height: '220px', objectFit: 'cover' }} 
        />
      </div>

      {/* Cuerpo de la Tarjeta */}
      <CardBootstrap.Body className="px-0 pt-3 pb-1">
        <CardBootstrap.Title className="fw-bold fs-4 m-0">{title}</CardBootstrap.Title>
        
        <CardBootstrap.Text style={{ color: '#b2bec3', fontSize: '0.9rem' }} className="my-2">
  {instructor}
</CardBootstrap.Text>
        
        <CardBootstrap.Text className="fw-semibold my-3" style={{ color: '#e0e0e0' }}>
          Precio: <span style={{ color: '#ffd700' }}>{price}</span> mxn
        </CardBootstrap.Text>
        
        <Button 
          variant="outline-secondary" 
          className="text-white-50 w-100 border-secondary-subtle"
          style={{ backgroundColor: 'transparent' }}
        >
          Mas información
        </Button>
      </CardBootstrap.Body>
    </CardBootstrap>
  );
}

export default Card;