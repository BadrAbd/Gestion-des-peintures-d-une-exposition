<?php

namespace App\Controller;
use App\Repository\PeintureRepository;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\HttpFoundation\Request;
use Doctrine\ORM\EntityManagerInterface;
use App\Entity\Peinture;
use Symfony\Component\HttpFoundation\File\Exception\FileException;

final class Controller extends AbstractController
{
    public function new(Request $request): Response
{
    // ... form handling
    
    if ($form->isSubmitted() && $form->isValid()) {
        $imageFile = $form->get('image')->getData();
        
        if ($imageFile) {
            $newFilename = uniqid().'.'.$imageFile->guessExtension();
            
            try {
                $imageFile->move(
                    $this->getParameter('images_directory'),
                    $newFilename
                );
            } catch (FileException $e) {
                // Handle exception
            }
            
            $peinture->setImage($newFilename);
        }
        
        // ... save to database
    }
    }
    public function index(PeintureRepository $peintureRepository) 
    {
        $peintures=$peintureRepository->findAll();
        return $this->render('home.html.twig', ["peintures"=>$peintures]) ;
    }
     public function ajout()
    {       
        return $this->render('ajout.html.twig');
    }
    public function ajoutPeinture(EntityManagerInterface $entityManager, Request $request)
    {
        $titre = $request->request->get("titre");
        $artiste = $request->request->get("artiste");
        $dimensions = $request->request->get("dimensions");
        $technique = $request->request->get("technique");

        $peinture = new Peinture();
        $peinture->setTitre($titre);
        $peinture->setArtiste($artiste);
        $peinture->setDimensions($dimensions);
        $peinture->setTechnique($technique);
        $peinture->setDate(new \DateTime());

        $imageFile = $request->files->get('image');
        if ($imageFile) {
            $newFilename = uniqid().'.'.$imageFile->guessExtension();
            try {
                $imageFile->move(
                    $this->getParameter('images_directory'),
                    $newFilename
                );
                $peinture->setImage($newFilename);
            } catch (FileException $e) {
                // Handle exception
            }
        }

        $entityManager->persist($peinture);
        $entityManager->flush();

        return $this->render('ajoutPeinture.html.twig');
    }

    public function modifier(int $id, PeintureRepository $produitRepository)
    {
        $peinture = $produitRepository->find($id);
        return $this->render('modifier.html.twig', ["peinture" => $peinture]);
    }
    public function modifierPeinture(EntityManagerInterface $entityManager, Request $request)
    {
        $id = $request->request->get("id");
        $peinture = $entityManager->getRepository(Peinture::class)->find($id);
        $titre = $request->request->get("titre");
        $artiste = $request->request->get("artiste");
        $dimensions = $request->request->get("dimensions");
        $technique = $request->request->get("technique");
        $dateString = $request->request->get("date");

        $peinture->setTitre($titre);
        $peinture->setArtiste($artiste);
        $peinture->setDimensions($dimensions);
        $peinture->setTechnique($technique);
        
        // Convert string date to DateTime object
        if ($dateString) {
            $peinture->setDate(new \DateTime($dateString));
        }

        $imageFile = $request->files->get('image');
        if ($imageFile) {
            $newFilename = uniqid().'.'.$imageFile->guessExtension();
            try {
                $imageFile->move(
                    $this->getParameter('images_directory'),
                    $newFilename
                );
                $peinture->setImage($newFilename);
            } catch (FileException $e) {
                // Handle exception
            }
        }

        $entityManager->flush();
        return $this->redirect('/');
    }
 
    public function supprimer(int $id, EntityManagerInterface $entityManager)
    {
        $peinture = $entityManager->getRepository(Peinture::class)->find($id);
        $entityManager->remove($peinture);
        $entityManager->flush();
        return $this->redirect('/');
    }


}
