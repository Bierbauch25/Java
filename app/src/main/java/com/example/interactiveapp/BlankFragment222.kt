package com.example.interactiveapp

import android.os.Bundle
import androidx.fragment.app.Fragment
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import androidx.navigation.findNavController

class BlankFragment222 : Fragment() {

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        val view = inflater.inflate(R.layout.fragment_blank222, container, false)

        view.findViewById<Button>(R.id.button2).setOnClickListener {
            it.findNavController().navigate(R.id.action_blankFragment222_to_gameFragment)
        }

        view.findViewById<Button>(R.id.button).setOnClickListener {
            it.findNavController().navigate(R.id.action_blankFragment222_to_titleFragment)
        }

        return view
    }
}