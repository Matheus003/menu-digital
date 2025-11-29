import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Home } from 'lucide-react';

export default function Order() {
  const { token } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-3 sm:p-4">
      <Card className="p-6 sm:p-8 text-center max-w-md w-full">
        <div className="mb-4 sm:mb-6 flex justify-center">
          <div className="bg-secondary/20 p-3 sm:p-4 rounded-full">
            <CheckCircle2 className="h-12 w-12 sm:h-16 sm:w-16 text-secondary" />
          </div>
        </div>
        
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Pedido Confirmado!</h1>
        <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
          Seu pagamento foi processado com sucesso
        </p>

        <div className="bg-muted p-4 sm:p-6 rounded-lg mb-4 sm:mb-6">
          <p className="text-xs sm:text-sm text-muted-foreground mb-2">
            Token do seu pedido:
          </p>
          <p className="text-3xl sm:text-4xl font-bold text-primary tracking-wider">
            {token}
          </p>
        </div>

        <div className="bg-accent/10 border-2 border-accent rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
          <p className="text-xs sm:text-sm font-semibold">
            ⚡ Guarde este token para acompanhar seu pedido
          </p>
        </div>

        <Button onClick={() => navigate('/')} className="w-full h-12 sm:h-11 text-base" size="lg">
          <Home className="mr-2 h-4 w-4" />
          Voltar ao Início
        </Button>
      </Card>
    </div>
  );
}
